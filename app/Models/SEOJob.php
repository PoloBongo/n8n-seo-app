<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SEOJob extends Model
{
    protected $table = 'seo_jobs';

    protected $fillable = [
        'user_id',
        'url',
        'status',
        'error_message',
    ];

    public function report() {
        return $this->hasOne(SEOReport::class);
    }
}
