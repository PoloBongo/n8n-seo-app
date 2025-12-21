<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SeoChatMessage extends Model
{
    protected $fillable = ['role', 'content'];

    public function thread()
    {
        return $this->belongsTo(SeoChatThread::class);
    }
}
