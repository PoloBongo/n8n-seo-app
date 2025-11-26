<?php

namespace App\Http\Controllers;

use App\Models\SEOJob;
use App\Models\SEOReport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SEOController extends Controller
{
    /**
     * 1️⃣ Le client démarre une analyse SEO
     */
    public function start(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'url' => 'required|url',
        ]);

        $job = SEOJob::create([
            'user_id' => $validated['user_id'],
            'url' => $validated['url'],
            'status' => 'pending',
        ]);

        Http::post(env('N8N_WEBHOOK_URL'), [
            'job_id' => $job->id,
            'url' => $job->url,
            'user_id' => $job->user_id,
        ]);

        return response()->json([
            'job_id' => $job->id,
            'message' => 'Analyse SEO en file d’attente',
        ]);
    }

    /**
     * 2️⃣ n8n récupère la tâche à traiter
     */
    public function getJob($id)
    {
        $job = SEOJob::findOrFail($id);

        return response()->json($job);
    }

    /**
     * 3️⃣ n8n a fini → upload S3 + mise à jour du job
     */
    public function complete(Request $request, $id)
    {
        $job = SEOJob::findOrFail($id);

        $validated = $request->validate([
            'report_json_gz' => 'required',        // contenu gzip en base64
            'filename' => 'required|string',       // nom côté s3
        ]);

        // convertir base64 → données gzip
        $gzipData = base64_decode($validated['report_json_gz']);

        // upload S3
        $path = "seo_reports/client_{$job->user_id}/" . $validated['filename'];
        Storage::disk('s3')->put($path, $gzipData);

        // créer le rapport
        SEOReport::create([
            'seo_job_id' => $job->id,
            'user_id' => $job->user_id,
            'url' => $job->url,
            'storage_path' => $path,
        ]);

        // update status
        $job->update([
            'status' => 'done',
            'error_message' => null,
        ]);

        return response()->json([
            'message' => 'Rapport enregistré',
            's3_path' => $path,
        ]);
    }
}
