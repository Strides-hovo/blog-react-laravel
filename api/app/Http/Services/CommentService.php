<?php
declare (strict_types = 1);

namespace App\Http\Services;

use App\Models\Comment;
use Illuminate\Database\Eloquent\Collection;

class CommentService
{

    public function create(array $data, int $article_id): Comment
    {
        return Comment::create([
            'article_id' => $article_id,
            'author'     => $data['author'],
            'content'    => $data['content'],
        ]);
    }

    public function find(int $id): Comment
    {
        return Comment::findOrFail($id);
    }

    public function all(int $article_id): Collection
    {
        return Comment::where('article_id', $article_id)->get();
    }
}
