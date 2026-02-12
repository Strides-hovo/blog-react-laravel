<?php

use App\Http\Controllers\ArticleController;
use App\Http\Controllers\CommentController;
use Illuminate\Support\Facades\Route;

// Articles CRUD
Route::apiResource('articles', ArticleController::class)->only(['index', 'store', 'show']);

// Comments CRUD
Route::apiResource('articles.comments', CommentController::class)->only(['index', 'store', 'show'])->shallow();

// Health check
Route::get('/health', function () {
    return response()->json(['status' => 'ok']);
});
