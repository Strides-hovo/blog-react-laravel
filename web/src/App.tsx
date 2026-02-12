import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Articles from './pages/Articles';
import CreateArticle from './pages/CreateArticle';
import ArticleDetail from './pages/ArticleDetail';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/articles" element={<Articles />} />
                <Route path="/articles/create" element={<CreateArticle />} />
                <Route path="/articles/:id" element={<ArticleDetail />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
