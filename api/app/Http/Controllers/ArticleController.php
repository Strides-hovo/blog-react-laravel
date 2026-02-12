<?php
declare (strict_types = 1);

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\ArticleRequest;
use App\Http\Services\ArticleService;
use Illuminate\Http\JsonResponse;

class ArticleController extends Controller
{
    public function __construct(private readonly ArticleService $service)
    {
    }

    public function index(): JsonResponse
    {
        try {
            $articles = $this->service->all();
            return response()->json($articles);
        } catch (\Throwable $th) {
            return response()->json(['error' => 'Failed to retrieve articles', 'message' => $th->getMessage()], 500);
        }
    }

    public function store(ArticleRequest $request): JsonResponse
    {
        try {
            $article = $this->service->create($request->validated());
            return response()->json($article, 201);
        } catch (\Throwable $th) {
            return response()->json(['error' => 'Failed to create article', 'message' => $th->getMessage()], 500);
        }
    }

    public function show(string $id): JsonResponse
    {
        try {
            $article = $this->service->findArticle(intval($id));
            return response()->json($article);
        } catch (\Throwable $th) {
            return response()->json(['error' => 'Failed to retrieve article', 'message' => $th->getMessage()], 500);
        }
    }
}
