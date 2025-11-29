<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use App\Http\Controllers\Controller;
use App\Models\SeoJob;

use Aws\S3\S3Client;
use Aws\Exception\AwsException;

class SeoReportController extends Controller
{
    protected S3Client $s3;

    public function __construct()
    {
        $this->s3 = new S3Client([
            'region' => env('AWS_DEFAULT_REGION', 'eu-west-3'),
            'version' => 'latest',
            'credentials' => [
                'key' => env('AWS_ACCESS_KEY_ID'),
                'secret' => env('AWS_SECRET_ACCESS_KEY'),
            ],
        ]);
    }

    // 📌 Liste des rapports
    public function index(Request $request)
    {
        $userId = $request->query('user_id');

        return SeoJob::where('user_id', $userId)
            ->orderByDesc('created_at')
            ->get();
    }

    // 📌 Détails d’un rapport
    public function show($id)
    {
        $job = SeoJob::find($id);

        if (!$job) {
            return response()->json(['error' => 'Report not found'], 404);
        }

        $audits = [];

        if (filter_var($job->url, FILTER_VALIDATE_URL)) {
            // Parse S3 URL
            $parsedUrl = parse_url($job->url);
            $bucket = explode('.', $parsedUrl['host'])[0]; // ex: 'seo-reports-n8n-dev'
            $key = ltrim($parsedUrl['path'], '/');        // ex: 'seo_report_1.json'

            try {
                $result = $this->s3->getObject([
                    'Bucket' => $bucket,
                    'Key'    => $key,
                ]);

                $json = (string) $result['Body'];
                $data = json_decode($json, true);

                $audits = $data['audits'] ?? $data; // Si structure différente

            } catch (\Exception $e) {
                return response()->json([
                    'url' => $job->url,
                    'audits' => [],
                    'error' => 'Impossible de récupérer les audits S3: ' . $e->getMessage(),
                ], 500);
            }
        }

        return response()->json([
            'url' => $job->url,
            'audits' => $audits,
        ]);
    }

    public function lastReport(Request $request)
    {
        $report = SeoJob::where('user_id', Auth::id())
            ->orderByDesc('created_at')
            ->first(['id', 'url', 'file_name', 'created_at']);

        if (!$report) {
            return response()->json(null);
        }

        // Récupérer le JSON depuis S3
        $items = [];
        try {
            $parsedUrl = parse_url($report->url);
            $bucket = explode('.', $parsedUrl['host'])[0];
            $key = ltrim($parsedUrl['path'], '/');

            $result = $this->s3->getObject([
                'Bucket' => $bucket,
                'Key'    => $key,
            ]);

            $json = (string) $result['Body'];
            $items = json_decode($json, true);

        } catch (\Exception $e) {
            return response()->json([
                'report' => $report,
                'items'  => [],
                'error'  => 'Impossible de récupérer le rapport S3: ' . $e->getMessage(),
            ], 500);
        }

        // Calcul des stats
        $stats = [
            'globalScore'    => 0,
            'issuesToFix'    => count($items),
            'critical'       => 0,
            'potentialGain'     => 0,
            'potentialPercent'  => 0,
        ];

        $totalCurrentPoints = 0;
        $totalMaxPoints     = 0;

        foreach ($items as $item) {
            $current = $item['gainScoreNumerique'] ?? 0;
            $max = max($current, 100);

            $totalCurrentPoints += $current;
            $totalMaxPoints     += $max;

            if (($item['severite'] ?? '') === 'CRITICAL') {
                $stats['critical']++;
            }
        }

        $stats['globalScore'] = $stats['issuesToFix'] > 0
            ? round($totalCurrentPoints / $stats['issuesToFix'], 2)
            : 0;
        $stats['potentialGain'] = $totalMaxPoints - $totalCurrentPoints;
        $stats['potentialPercent'] = $totalMaxPoints > 0
            ? round(($stats['potentialGain'] / $totalMaxPoints) * 100, 2)
            : 0;

        return response()->json([
            'report' => $report,
            // 'items'  => $items,
            'stats'  => $stats,
        ]);
    }
}
