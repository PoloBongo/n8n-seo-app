<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SeoUploadController extends Controller
{
    public function upload(Request $request)
    {
        $fileName = $request->input('file_name');
        $fileUrl  = $request->input('file_url');

        // Sauvegarder en base
        \DB::table('seo_jobs')->insert([
            'user_id' => 1, // exemple
            'url' => $fileUrl,
            'file_name' => $fileName,
            'status' => 'pending',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['success' => true]);
    }
}