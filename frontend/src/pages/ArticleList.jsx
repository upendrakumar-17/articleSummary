import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import { articleService } from '../api/articleService';
import { useAuth } from '../context/AuthContext';
import SubNavbar from '../components/SubNavbar';
import './Articles.css';

const ArticleList = () => {
    const [articles, setArticles] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const { isAdmin } = useAuth();

    useEffect(() => {
        fetchArticles();
    }, []);

    const filteredArticles = useMemo(() => {
        if (searchQuery.trim() === '') {
            return articles;
        }
        const query = searchQuery.toLowerCase();
        return articles.filter((article) => {
            const titleMatch = article.title.toLowerCase().includes(query);
            const contentMatch = article.content.toLowerCase().includes(query);
            const tagsMatch = article.tags?.some((tag) =>
                tag.toLowerCase().includes(query)
            );
            return titleMatch || contentMatch || tagsMatch;
        });
    }, [searchQuery, articles]);

    const fetchArticles = async () => {
        try {
            const data = await articleService.getAllArticles();
            setArticles(data.articles);

        } catch (err) {
            setError('Failed to fetch articles');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this article?')) {
            return;
        }

        try {
            await articleService.deleteArticle(id);
            setArticles(articles.filter((article) => article._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete article');
        }
    };

    const handleDownloadPDF = (article) => {
        const doc = new jsPDF();

        // Title
        doc.setFontSize(20);
        doc.text(article.title, 20, 20);

        // Author & Date
        doc.setFontSize(10);
        doc.setTextColor(100);
        const authorText = `By ${article.createdBy?.fullName || 'Unknown'} | ${new Date(article.createdAt).toLocaleDateString()}`;
        doc.text(authorText, 20, 30);

        // Tags
        if (article.tags && article.tags.length > 0) {
            doc.text(`Tags: ${article.tags.join(', ')}`, 20, 35);
        }

        // Summary
        doc.setFontSize(14);
        doc.setTextColor(0);
        doc.text('Summary', 20, 45);

        doc.setFontSize(12);
        const splitSummary = doc.splitTextToSize(article.summary || '', 170);
        doc.text(splitSummary, 20, 52);

        // Content
        let yPos = 52 + (splitSummary.length * 5) + 10;
        doc.setFontSize(14);
        doc.text('Content', 20, yPos);

        doc.setFontSize(12);
        const splitContent = doc.splitTextToSize(article.content, 170);

        // Check for page break
        if (yPos + 10 + (splitContent.length * 5) > 280) {
            // Simple logic: just adding content. For robust multi-page, iterating is better but this is a quick implementation
            doc.addPage();
            yPos = 20;
        }

        doc.text(splitContent, 20, yPos + 7);

        doc.save(`${article.title.replace(/\s+/g, '_')}.pdf`);
    };

    if (loading) {
        return <div className="loading">Loading articles...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <>
            <SubNavbar
                pageName="All Articles"
                searchQuery={searchQuery}
                onSearchChange={(e) => setSearchQuery(e.target.value)}
                showSearch={true}
            />
            <div className="articles-container">

                {filteredArticles.length === 0 ? (
                    <div className="no-articles">
                        <p>{searchQuery ? 'No articles found matching your search.' : 'No articles yet. Be the first to create one!'}</p>
                    </div>
                ) : (
                    <div className="articles-grid">
                        {filteredArticles.map((article) => (
                            <div key={article._id} className="article-card">
                                <div className="article-header">
                                    <h3>
                                        <Link to={`/articles/${article._id}`}>{article.title}</Link>
                                    </h3>
                                </div>

                                <p className="article-summary">
                                    {article.summary || article.content.substring(0, 150) + '...'}
                                </p>

                                <div className="article-meta">
                                    <span className="article-author">
                                        By {article.createdBy?.fullName || 'Unknown'}
                                    </span>
                                    <span className="article-date">
                                        {new Date(article.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                {article.tags && article.tags.length > 0 && (
                                    <div className="article-tags">
                                        {article.tags.map((tag, index) => (
                                            <span key={index} className="tag">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="article-actions">
                                    <Link to={`/articles/${article._id}`} className="btn-read">
                                        Read More
                                    </Link>
                                    <button
                                        onClick={() => handleDownloadPDF(article)}
                                        className="btn-download"
                                        title="Download as PDF"
                                    >
                                        ⬇️
                                    </button>
                                    {isAdmin && (
                                        <button
                                            onClick={() => handleDelete(article._id)}
                                            className="btn-delete"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default ArticleList;
