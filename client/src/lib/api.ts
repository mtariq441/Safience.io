import { apiRequest } from "./queryClient";

export const api = {
  // Blog API
  blog: {
    getAll: (limit?: number) => {
      const url = limit ? `/api/blog?limit=${limit}` : '/api/blog';
      return fetch(url).then(res => res.json());
    },
    getById: (id: string) => fetch(`/api/blog/${id}`).then(res => res.json()),
    create: (data: any) => apiRequest('POST', '/api/blog', data),
    update: (id: string, data: any) => apiRequest('PUT', `/api/blog/${id}`, data),
    delete: (id: string) => apiRequest('DELETE', `/api/blog/${id}`),
  },

  // Contact API
  contact: {
    submit: (data: any) => apiRequest('POST', '/api/contact', data),
    getAll: () => fetch('/api/contact').then(res => res.json()),
  },

  // Stats API
  stats: {
    get: () => fetch('/api/stats').then(res => res.json()),
    update: (data: any) => apiRequest('PUT', '/api/stats', data),
  },

  // Partners API
  partners: {
    getAll: () => fetch('/api/partners').then(res => res.json()),
    getStats: () => fetch('/api/partner-stats').then(res => res.json()),
  },
};
