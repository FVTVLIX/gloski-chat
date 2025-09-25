import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

class ChatAPI {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor for adding auth tokens if needed
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('chatToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  async sendMessage(message, sessionId, context, chatMode = 'expert') {
    try {
      const response = await this.client.post('/api/chat', {
        message,
        sessionId,
        context,
        chatMode,
        timestamp: new Date().toISOString()
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to send message: ${error.message}`);
    }
  }

  async getConversationHistory(sessionId) {
    try {
      const response = await this.client.get(`/api/conversation/${sessionId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get conversation history: ${error.message}`);
    }
  }

  async updateCustomerContext(sessionId, context) {
    try {
      const response = await this.client.put(`/api/context/${sessionId}`, context);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update context: ${error.message}`);
    }
  }

  async getProductRecommendations(skinType, concerns, priceRange) {
    try {
      const response = await this.client.post('/api/recommendations', {
        skinType,
        concerns,
        priceRange
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get recommendations: ${error.message}`);
    }
  }

  async reportIssue(sessionId, messageId, issue) {
    try {
      const response = await this.client.post('/api/report', {
        sessionId,
        messageId,
        issue,
        timestamp: new Date().toISOString()
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to report issue: ${error.message}`);
    }
  }
}

export const chatAPI = new ChatAPI();