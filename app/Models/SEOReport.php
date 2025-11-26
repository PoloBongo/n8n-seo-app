<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SEOReport extends Model
{
    protected $fillable = [
        'seo_job_id',
        'user_id',
        'url',
        'storage_path',
    ];

    public function job() {
        return $this->belongsTo(SEOJob::class);
    }
}