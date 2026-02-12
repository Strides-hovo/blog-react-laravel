import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

type Article = {
    id: number;
    title: string;
    content: string;
    created_at: string;
};

type Comment = {
    id: number;
    author: string | null;
    content: string;
    created_at: string;
};

type CommentForm = {
    author: string;
    content: string;
};

function ArticleDetail() {
    const { id } = useParams<{ id: string }>();
    const [article, setArticle] = useState<Article | null>(null);
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [newComment, setNewComment] = useState<CommentForm>({ author: '', content: '' });
    const [submitting, setSubmitting] = useState(false);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

    useEffect(() => {
        if (!id) {
            setError('Некорректный идентификатор статьи');
            setLoading(false);
            return;
        }
        fetchArticle(id);
        fetchComments(id);
    }, [id]);

    const fetchArticle = async (articleId: string) => {
        try {
            const response = await fetch(`${API_URL}/articles/${articleId}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setArticle(data);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error';
            setError(message);
            console.error('Error fetching article:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchComments = async (articleId: string) => {
        try {
            const response = await fetch(`${API_URL}/articles/${articleId}/comments`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setComments(data);
        } catch (err) {
            console.error('Error fetching comments:', err);
        }
    };

    const handleSubmitComment = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!id || !newComment.author.trim() || !newComment.content.trim()) return;

        setSubmitting(true);
        try {
            const response = await fetch(`${API_URL}/articles/${id}/comments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newComment)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            setComments((prev) => [...prev, data]);
            setNewComment({ author: '', content: '' });
        } catch (err) {
            console.error('Error creating comment:', err);
            const message = err instanceof Error ? err.message : 'Unknown error';
            alert('Ошибка при добавлении комментария: ' + message);
        } finally {
            setSubmitting(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    <p className="mt-4 text-gray-600">Загрузка статьи...</p>
                </div>
            </div>
        );
    }

    if (error || !article) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-500 text-6xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Статья не найдена</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <Link
                        to="/articles"
                        className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors inline-block"
                    >
                        Вернуться к списку статей
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <Link to="/articles" className="text-indigo-600 hover:text-indigo-800 mb-2 inline-block">
                        ← Назад к статьям
                    </Link>
                    <h1 className="text-4xl font-bold text-gray-900 mt-2">{article.title}</h1>
                    <p className="text-gray-500 mt-2">Опубликовано: {formatDate(article.created_at)}</p>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Article Content */}
                <div className="bg-white shadow-md rounded-lg p-8 mb-8">
                    <div className="prose max-w-none">
                        <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {article.content}
                        </p>
                    </div>
                </div>

                {/* Comments Section */}
                <div className="bg-white shadow-md rounded-lg p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Комментарии ({comments.length})
                    </h2>

                    {/* Add Comment Form */}
                    <form onSubmit={handleSubmitComment} className="mb-8">
                        <div className="mb-4">
                            <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
                                Ваше имя <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="author"
                                value={newComment.author}
                                onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
                                maxLength={255}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                                placeholder="Введите ваше имя"
                                required
                            />
                            <p className="mt-1 text-sm text-gray-500">{newComment.author.length}/255 символов</p>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                                Комментарий <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="content"
                                value={newComment.content}
                                onChange={(e) => setNewComment({ ...newComment, content: e.target.value })}
                                rows={4}
                                maxLength={1000}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors resize-none"
                                placeholder="Напишите ваш комментарий..."
                                required
                            />
                            <p className="mt-1 text-sm text-gray-500">{newComment.content.length}/1000 символов</p>
                        </div>
                        <button
                            type="submit"
                            disabled={submitting || !newComment.author.trim() || !newComment.content.trim()}
                            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {submitting ? 'Отправка...' : 'Добавить комментарий'}
                        </button>
                    </form>

                    {/* Comments List */}
                    <div className="space-y-4">
                        {comments.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">Пока нет комментариев. Будьте первым!</p>
                        ) : (
                            comments.map((comment) => (
                                <div
                                    key={comment.id}
                                    className="border-l-4 border-indigo-500 bg-gray-50 p-4 rounded-r-lg"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="font-semibold text-indigo-600">{comment.author || 'Аноним'}</p>
                                        <p className="text-sm text-gray-500">{formatDate(comment.created_at)}</p>
                                    </div>
                                    <p className="text-gray-800">{comment.content}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default ArticleDetail;
