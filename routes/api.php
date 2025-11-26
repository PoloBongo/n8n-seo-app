<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SEOController;
use App\Http\Controllers\SeoUploadController;
use App\Http\Controllers\Api\SeoReportController;

Route::post('/seo/start', [SEOController::class, 'start']);
Route::get('/seo/job/{id}', [SEOController::class, 'getJob']);
Route::post('/seo/job/{id}/complete', [SEOController::class, 'complete']);
Route::post('/seo-upload', [SeoUploadController::class, 'upload']);

Route::get('/seo/reports', [SeoReportController::class, 'index']);
Route::get('/seo/reports/{id}', [SeoReportController::class, 'show']);