const API_BASE = '/api';

class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export const api = {
  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    
    console.log(`API Request: ${options.method || 'GET'} ${url}`, options.body);

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      console.log(`API Response: ${response.status} ${response.statusText} for ${url}`);

      if (options.method === 'OPTIONS') {
        return {};
      }

      const contentType = response.headers.get('content-type');
      let data;
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json().catch(() => null);
      } else {
        data = await response.text().catch(() => null);
      }

      if (!response.ok) {
        console.error(`API Error ${response.status}:`, data);
        throw new ApiError(
          data?.message || data?.error || `HTTP error! status: ${response.status}`,
          response.status,
          data
        );
      }

      console.log(`API Success:`, data);
      return data;
    } catch (error) {
      console.error('Fetch error:', error);
      
      if (error.name === 'ApiError') {
        throw error;
      }
      
      throw new ApiError(
        `Network error: ${error.message}`,
        0,
        { originalError: error.message }
      );
    }
  },

  // Auth endpoints
  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: userData,
    });
  },

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: credentials,
    });
    
    if (response.token) {
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      console.log('Token saved');
    }
    
    return response;
  },

  // Movie endpoints
  async createMovie(movieData, token) {
    return this.request('/movies', {
      method: 'POST',
      body: movieData,
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  async getMovies(token) {
    return this.request('/movies', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  async getMovie(id, token) {
    return this.request(`/movies/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  async updateMovie(id, movieData, token) {
    return this.request(`/movies/${id}`, {
      method: 'PATCH',
      body: movieData,
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  async deleteMovie(id, token) {
    return this.request(`/movies/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  // Health check
  async healthCheck() {
    return this.request('/heal');
  }
};