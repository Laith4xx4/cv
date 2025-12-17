// API Configuration
const API_BASE_URL = '/api';

// API endpoints
export const API_ENDPOINTS = {
  CONTACT: '/Contacts',
  // Add more endpoints as needed
};

// API utility functions
export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Contact form submission
export const submitContactForm = async (formData) => {
  return apiRequest(API_ENDPOINTS.CONTACT, {
    method: 'POST',
    body: JSON.stringify(formData),
  });
};
