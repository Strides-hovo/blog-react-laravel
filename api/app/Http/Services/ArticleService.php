<?php
declare (strict_types = 1);

namespace App\Http\Services;

use App\Models\Article;
use Illuminate\Database\Eloquent\Collection;

class ArticleService
{
    public function create(array $data): Article
    {
        return Article::create($data);
    }

    public function findArticle(int $id): Article
    {
        return Article::findOrFail($id);
    }

    public function all(): Collection
    {
        return Article::select('id', 'title', 'excerpt', 'created_at')->get();
    }
}
