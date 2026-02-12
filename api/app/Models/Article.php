<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Models\Comment;

class Article extends Model
{
    use HasFactory;
    
    protected $fillable = ['title', 'content', 'excerpt'];

    public function comments()
    {
        return $this->hasMany(Comment::class);
    }
}
