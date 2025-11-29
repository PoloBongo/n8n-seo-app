<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\SeoController;
use App\Http\Controllers\Api\SeoReportController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('seo-reports', function () {
        $token = auth()->user()->createToken('seo')->plainTextToken;
        
        return Inertia::render('seo-reports', [
            'clientId' => auth()->id(),
            'token' => $token,
        ]);
    })->name('seoreport');

    Route::post('/seo/start', [SeoController::class, 'start']);

    Route::get('/seo/last-report', [SeoReportController::class, 'lastReport']);
});

require __DIR__.'/settings.php';
