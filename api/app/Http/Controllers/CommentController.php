<?php
declare (strict_types = 1);

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\CommentRequest;
use App\Http\Services\CommentService;
use Illuminate\Http\JsonResponse;

class CommentController extends Controller
{
    public function __construct(private readonly CommentService $service)
    {
    }

    public function index(string $article_id): JsonResponse
    {
        try {
            $comments = $this->service->all(intval($article_id));
            return response()->json($comments);
        } catch (\Throwable $th) {
            return response()->json(['error' => 'Failed to retrieve comments', 'message' => $th->getMessage()], 500);
        }
    }

    public function store(CommentRequest $request, string $article_id): JsonResponse
    {
        try {
            $validated = $request->validated();
            $comment   = $this->service->create($validated, intval($article_id));
            return response()->json($comment, 201);
        } catch (\Throwable $th) {
            return response()->json(['error' => 'Failed to create comment', 'message' => $th->getMessage()], 500);
        }
    }

    public function show(string $id): JsonResponse
    {
        try {
            $comment = $this->service->find(intval($id));
            return response()->json($comment);
        } catch (\Throwable $th) {
            return response()->json(['error' => 'Failed to retrieve comment', 'message' => $th->getMessage()], 500);
        }
    }
}
