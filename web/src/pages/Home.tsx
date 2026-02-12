import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-800 mb-4">Блог приложение</h1>
                <p className="text-xl text-gray-600 mb-8">Laravel API + React + Docker</p>
                <Link
                    to="/articles"
                    className="inline-block px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    Перейти к статьям
                </Link>
            </div>
        </div>
    );
}

export default Home;
