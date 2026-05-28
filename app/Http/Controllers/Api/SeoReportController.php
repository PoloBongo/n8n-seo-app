<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

use App\Http\Controllers\Controller;
use App\Models\SeoJob;

class SeoReportController extends Controller
{
    // Liste des rapports
    public function index(Request $request)
    {
        $userId  = $request->query('user_id');
        $perPage = (int) $request->query('per_page', 6);

        return SeoJob::where('user_id', $userId)
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    // Détails d'un rapport
    public function show($id)
    {
        $job = SeoJob::find($id);

        if (!$job) {
            return response()->json(['error' => 'Report not found'], 404);
        }

        $audits = [];

        try {
            $path = 'seo-reports/' . $job->file_name;

            if (!Storage::disk('local')->exists($path)) {
                return response()->json(['url' => $job->url, 'audits' => []], 200);
            }

            $json = Storage::disk('local')->get($path);
            $data = json_decode($json, true);

            $audits = $data['audits'] ?? $data;

        } catch (\Exception $e) {
            return response()->json([
                'url'    => $job->url,
                'audits' => [],
                'error'  => $e->getMessage(),
            ], 500);
        }

        return response()->json([
            'url'    => $job->url,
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

        $items = [];

        try {
            $path = 'seo-reports/' . $report->file_name;

            if (Storage::disk('local')->exists($path)) {
                $json  = Storage::disk('local')->get($path);
                $items = json_decode($json, true) ?? [];
            }

        } catch (\Exception $e) {
            // Fichier illisible, on renvoie des stats vides
        }

        $stats = [
            'globalScore'      => 0,
            'issuesToFix'      => 0,
            'critical'         => 0,
            'potentialGain'    => 0,
            'potentialPercent' => 0,
        ];

        $totalCurrentPoints = 0;
        $totalMaxPoints     = 0;
        $issuesToFix        = 0;

        foreach ($items as $item) {
            $currentScore = isset($item['scoreActuel'])
                ? intval(explode('/', $item['scoreActuel'])[0])
                : 0;

            $maxScore = isset($item['scoreObjectif'])
                ? intval(explode('/', $item['scoreObjectif'])[1] ?? 100)
                : 100;

            $totalCurrentPoints += $currentScore;
            $totalMaxPoints     += $maxScore;

            if ($currentScore < $maxScore) {
                $issuesToFix++;
            }

            $severite = strtoupper($item['severite'] ?? '');
            if (in_array($severite, ['ÉLEVÉE', 'CRITIQUE', 'MAJEURE'])) {
                $stats['critical']++;
            }
        }

        $stats['issuesToFix']      = $issuesToFix;
        $stats['globalScore']      = $totalMaxPoints > 0
            ? round(($totalCurrentPoints / $totalMaxPoints) * 100, 2)
            : 0;
        $stats['potentialGain']    = $totalMaxPoints - $totalCurrentPoints;
        $stats['potentialPercent'] = $totalMaxPoints > 0
            ? round(($stats['potentialGain'] / $totalMaxPoints) * 100, 2)
            : 0;

        return response()->json([
            'report' => $report,
            'stats'  => $stats,
        ]);
    }
}
