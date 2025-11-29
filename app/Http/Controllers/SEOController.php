<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http; 

class SeoController extends Controller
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

        Http::post(env('N8N_WEBHOOK_URL'));

        return response()->json([
            'message' => 'Analyse SEO en file d’attente',
        ]);
    }
}
