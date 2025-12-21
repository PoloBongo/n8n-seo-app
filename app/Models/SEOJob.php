<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SeoJob extends Model
{
    protected $table = 'seo_jobs';

    protected $fillable = [
        'user_id',
        'url',
        'file_name',
        'status',
        'error_message',
    ];

    public function report() {
        return $this->hasOne(SeoReport::class);
    }

    public function chatThreads()
    {
        return $this->hasMany(SeoChatThread::class);
    }
}
