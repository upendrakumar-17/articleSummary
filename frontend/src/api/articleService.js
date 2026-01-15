import api from './axios';

export const articleService = {
    // Get all articles
    getAllArticles: async () => {
        const response = await api.get('/articles');
        return response.data;
    },

    // Get single article by ID
    getArticleById: async (id) => {
        const response = await api.get(`/articles/${id}`);
        return response.data;
    },

    // Create new article
    createArticle: async (articleData) => {
        const response = await api.post('/articles', articleData);
        return response.data;
    },

    // Generate summary
    generateSummary: async (content) => {
        const response = await api.post('/articles/summary', { content });
        return response.data;
    },

    // Update article
    updateArticle: async (id, articleData) => {
        const response = await api.put(`/articles/${id}`, articleData);
        return response.data;
    },

    // Delete article
    deleteArticle: async (id) => {
        const response = await api.delete(`/articles/${id}`);
        return response.data;
    },
};
