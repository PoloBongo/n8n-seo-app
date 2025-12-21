<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SeoChatThread extends Model
{
    protected $fillable = ['seo_job_id', 'item_id'];

    public function job()
    {
        return $this->belongsTo(SeoJob::class, 'seo_job_id');
    }

    public function messages()
    {
        return $this->hasMany(SeoChatMessage::class)->orderBy('id');
    }
}
