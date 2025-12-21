<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SeoController;
use App\Http\Controllers\SeoUploadController;
use App\Http\Controllers\Api\SeoReportController;
use App\Http\Controllers\SeoChatController;

Route::post('/seo/start', [SeoController::class, 'start']);
Route::post('/seo-upload', [SeoUploadController::class, 'upload']);
Route::post('/seo-chat', [SeoChatController::class, 'ask']);

Route::get('/seo/reports', [SeoReportController::class, 'index']);
Route::get('/seo/reports/{id}', [SeoReportController::class, 'show']);