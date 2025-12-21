<?php

namespace App\Http\Controllers;

use App\Models\SeoChatThread;
use App\Services\Ai\LocalSeoChatService;
use Illuminate\Http\Request;

class SeoChatController extends Controller
{
    protected LocalSeoChatService $seoChat;

    public function __construct(LocalSeoChatService $seoChat)
    {
        $this->seoChat = $seoChat;
    }

    public function ask(Request $request)
    {
        $data = $request->validate([
            'seo_job_id' => 'required|exists:seo_jobs,id',
            'item' => 'required|array',
            'question' => 'required|string|max:1000',
        ]);

        $item = $data['item'];
        $question = $data['question'];

        // Thread (audit + item)
        $thread = SeoChatThread::firstOrCreate([
            'seo_job_id' => $data['seo_job_id'],
            'item_id' => $item['id'],
        ]);

        // Save user question
        $thread->messages()->create([
            'role' => 'user',
            'content' => $question,
        ]);

        // Call ai
        $response = $this->seoChat->ask($item, $question);

        // Save ai question
        $thread->messages()->create([
            'role' => 'assistant',
            'content' => json_encode($response, JSON_UNESCAPED_UNICODE),
        ]);

        // return full history
        return response()->json([
            'messages' => $thread->messages()->orderBy('id')->get(),
        ]);
    }
}
