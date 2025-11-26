<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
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

        return DB::table('seo_jobs')
            ->where('user_id', $userId)
            ->orderByDesc('created_at')
            ->get();
    }

    // 📌 Détails d’un rapport
public function show($id)
{
    $job = DB::table('seo_jobs')->find($id);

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
}
