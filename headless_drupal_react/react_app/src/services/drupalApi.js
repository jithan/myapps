import axios from 'axios';

const API_BASE_URL = '/jsonapi';

export const fetchArticles = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/node/article`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching articles:', error);
    throw error;
  }
};

export const fetchArticle = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/node/article/${id}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching article with id ${id}:`, error);
    throw error;
  }
};
