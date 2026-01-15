import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { articleService } from '../api/articleService';
import './CreateArticle.css';

const CreateArticle = () => {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        summary: '',
        tags: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const articleData = {
                ...formData,
                tags: formData.tags.split(',').map((tag) => tag.trim()).filter((tag) => tag),
            };

            await articleService.createArticle(articleData);
            navigate('/articles');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create article');
        } finally {
            setLoading(false);
        }
    };

    const handleGenerateSummary = async () => {
        if (!formData.content) {
            setError("Content is required to generate a summary.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const data = await articleService.generateSummary(formData.content);
            setFormData(prev => ({ ...prev, summary: data.summary }));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to generate summary");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-article-container">
            <div className="create-article-card">
                <h2>Create New Article</h2>
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title *</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            placeholder="Enter article title"
                        />
                    </div>



                    <div className="form-group">
                        <label htmlFor="summary">Summary</label>
                        <div className="summary-input-group">
                            <textarea
                                id="summary"
                                name="summary"
                                value={formData.summary}
                                onChange={handleChange}
                                rows="3"
                                placeholder="Summary will appear here..."
                            />
                            <button
                                type="button"
                                onClick={handleGenerateSummary}
                                className="btn-generate"
                                disabled={loading || !formData.content}
                            >
                                {loading ? 'Generating...' : 'Generate Summary'}
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">Content *</label>
                        <textarea
                            id="content"
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            required
                            rows="12"
                            placeholder="Write your article content here..."
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="tags">Tags</label>
                        <input
                            type="text"
                            id="tags"
                            name="tags"
                            value={formData.tags}
                            onChange={handleChange}
                            placeholder="Enter tags separated by commas (e.g., tech, nodejs, react)"
                        />
                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            onClick={() => navigate('/articles')}
                            className="btn-cancel"
                        >
                            Cancel
                        </button>
                        <button type="submit" className="btn-submit" disabled={loading || !formData.summary}>
                            {loading ? 'Creating...' : 'Create Article'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateArticle;
