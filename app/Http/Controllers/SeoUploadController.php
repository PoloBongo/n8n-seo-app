<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SeoUploadController extends Controller
{
    public function upload(Request $request)
    {
        $fileName = $request->input('file_name');
        $content  = $request->input('content'); // JSON string
        $userId   = $request->input('user_id', 1);

        if (!$fileName) {
            return response()->json(['error' => 'file_name requis'], 422);
        }

        // Sauvegarder le fichier JSON en local
        if ($content) {
            Storage::disk('local')->put('seo-reports/' . $fileName, $content);
        }

        \DB::table('seo_jobs')->insert([
            'user_id'    => $userId,
            'url'        => $request->input('url', ''),
            'file_name'  => $fileName,
            'status'     => 'done',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['success' => true]);
    }
}
