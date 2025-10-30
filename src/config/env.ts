// Environment configuration
export const config = {
  strapi: {
    url: process.env.REACT_APP_STRAPI_URL || 'http://localhost:1337',
    apiUrl: process.env.REACT_APP_API_URL || 'http://localhost:1337/api',
    apiToken: process.env.REACT_APP_STRAPI_API_TOKEN,
  },
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
};

// Validate required environment variables
export const validateEnv = () => {
  const required = ['REACT_APP_API_URL'];
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    console.warn('Missing environment variables:', missing);
  }
};

// Call validation on import
validateEnv();