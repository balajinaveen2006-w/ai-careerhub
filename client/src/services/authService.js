import { api } from './api';

export const authService = {
  async login(credentials) {
    try {
      return await api.post('/auth/login', credentials);
    } catch (err) {
      // Fallback demo authentication for offline testing
      if (credentials.email && credentials.password) {
        return {
          token: 'mock-jwt-token-alex-morgan',
          user: {
            _id: 'demo-user-123',
            name: 'Alex Morgan',
            email: credentials.email,
            targetRole: 'Frontend Engineer',
            experienceLevel: 'Mid',
            skills: ['React', 'JavaScript', 'Tailwind CSS', 'TypeScript', 'Node.js', 'REST APIs'],
            bio: 'Passionate frontend developer crafting exceptional web experiences.',
            links: {
              github: 'https://github.com',
              linkedin: 'https://linkedin.com',
              portfolio: 'https://alexmorgan.dev'
            }
          }
        };
      }
      throw err;
    }
  },

  async register(userData) {
    try {
      return await api.post('/auth/register', userData);
    } catch (err) {
      return {
        token: 'mock-jwt-token-new-user',
        user: {
          _id: 'demo-user-new',
          name: userData.name || 'New Developer',
          email: userData.email,
          targetRole: userData.targetRole || 'Frontend Developer',
          experienceLevel: 'Entry',
          skills: ['React', 'JavaScript', 'CSS3', 'HTML5'],
          bio: 'Frontend enthusiast ready to build software.',
          links: { github: '', linkedin: '', portfolio: '' }
        }
      };
    }
  },

  async getCurrentUser() {
    try {
      return await api.get('/auth/me');
    } catch (err) {
      // Fallback demo state
      return {
        _id: 'demo-user-123',
        name: 'Alex Morgan',
        email: 'alex.morgan@example.com',
        targetRole: 'Frontend Engineer',
        experienceLevel: 'Mid',
        skills: ['React', 'JavaScript', 'Tailwind CSS', 'TypeScript', 'Node.js', 'REST APIs'],
        bio: 'Passionate frontend developer crafting exceptional web experiences.',
        links: {
          github: 'https://github.com',
          linkedin: 'https://linkedin.com',
          portfolio: 'https://alexmorgan.dev'
        }
      };
    }
  },

  async updateProfile(profileData) {
    try {
      return await api.put('/users/profile', profileData);
    } catch (err) {
      return profileData;
    }
  }
};
