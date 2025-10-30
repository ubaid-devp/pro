import { config } from '../../config/env';

const API_BASE_URL = config.strapi.apiUrl;
const API_TOKEN = config.strapi.apiToken;

// Common headers for API requests
const getHeaders = () => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  if (API_TOKEN) {
    headers['Authorization'] = `Bearer ${API_TOKEN}`;
  }
  
  return headers;
};

export interface StrapiResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Strapi Media Interface
export interface StrapiMedia {
  data: {
    id: number;
    attributes: {
      name: string;
      alternativeText?: string;
      caption?: string;
      width: number;
      height: number;
      formats?: any;
      hash: string;
      ext: string;
      mime: string;
      size: number;
      url: string;
      previewUrl?: string;
      provider: string;
      provider_metadata?: any;
      createdAt: string;
      updatedAt: string;
      publishedAt: string;
    };
  };
}

export interface StrapiService {
  id: number;
  attributes: {
    title: string;
    description: string;
    shortDescription: string;
    icon: string;
    featuredimage: any; // Fixed: changed from string to StrapiMedia
    features: string[];
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
}

// Updated types to match your Strapi content types (supports both flattened and nested structures)
export interface Project {
  id: number;
  documentId?: string;
  title?: string;
  slug?: string;
  description?: any; 
  category?: string;
  client?: string;
  location?: string;
  completionDate?: string;
  featuredimage?: Array<{
    id: number;
    documentId: string;
    name: string;
    alternativeText?: string;
    caption?: string;
    width: number;
    height: number;
    formats?: any;
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl?: string;
    provider: string;
    provider_metadata?: any;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  }>;
  achievement?: any;
  testimonials?: any;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  attributes?: {
    site?: string;
    slug?: string;
    description?: any;
    category?: string;
    client?: string;
    location?: string;
    completionDate?: string;
    featuredimage?: {
      data: Array<{
        id: number;
        attributes: {
          name: string;
          alternativeText?: string;
          caption?: string;
          width: number;
          height: number;
          formats?: any;
          hash: string;
          ext: string;
          mime: string;
          size: number;
          url: string;
          previewUrl?: string;
          provider: string;
          provider_metadata?: any;
          createdAt: string;
          updatedAt: string;
          publishedAt: string;
        };
      }>;
    };
    createdAt?: string;
    updatedAt?: string;
    publishedAt?: string;
  };
}

export interface Achievement {
  id: number;
  documentId?: string;
  title?: string;
  description?: string;
  year?: string;
  category?: string;
  image?: {
    id: number;
    documentId: string;
    name: string;
    alternativeText?: string;
    caption?: string;
    width: number;
    height: number;
    formats?: any;
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl?: string;
    provider: string;
    provider_metadata?: any;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
  project?: any;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  attributes?: {
    title?: string;
    description?: string;
    year?: string;
    category?: string;
    image?: StrapiMedia; // Use the same interface
    createdAt?: string;
    updatedAt?: string;
    publishedAt?: string;
  };
}

export interface Testimonial {
  id: number;
  documentId?: string;
  client_name?: string;
  company?: string;
  testimonia?: string;
  rating?: number;
  photo?: {
    id: number;
    documentId: string;
    name: string;
    alternativeText?: string;
    caption?: string;
    width: number;
    height: number;
    formats?: any;
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl?: string;
    provider: string;
    provider_metadata?: any;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
  project?: any;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  attributes?: {
    client_name?: string;
    company?: string;
    testimonia?: string;
    rating?: number;
    photo?: StrapiMedia; // Use the same interface
    createdAt?: string;
    updatedAt?: string;
    publishedAt?: string;
  };
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  message: string;
  service?: string;
}

// Helper function to get image URL from Strapi media
export const getStrapiImageUrl = (image: StrapiMedia | null | undefined): string => {
  if (!image?.data?.attributes?.url) return '';
  const imageUrl = image.data.attributes.url;
  // Handle both absolute and relative URLs
  if (imageUrl.startsWith('http')) {
    return imageUrl;
  }
  return `${API_BASE_URL.replace('/api', '')}${imageUrl}`;
};

// Helper function to parse features safely
export const parseFeatures = (features: any): string[] => {
  if (!features) return [];
  if (Array.isArray(features)) return features;
  if (typeof features === 'string') {
    try {
      const parsed = JSON.parse(features);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
};

// FIXED API Service Functions - Added debugging and better error handling
export const apiService = {
  // Get all services
  async getServices(): Promise<StrapiService[]> {
    try {
      console.log('🔄 Fetching services from:', `${API_BASE_URL}/services?populate=*`);
      const response = await fetch(`${API_BASE_URL}/services?populate=*`, {
        headers: getHeaders(),
      });
      
      console.log('📡 Services Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Services API error:', response.status, errorText);
        throw new Error(`Failed to fetch services: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Services API response:', data);
      return data.data || [];
    } catch (error) {
      console.error('❌ Error fetching services:', error);
      return [];
    }
  },

  // Get all projects
  async getProjects(): Promise<Project[]> {
    try {
      console.log('🔄 Fetching projects from:', `${API_BASE_URL}/projects?populate=*`);
      const response = await fetch(`${API_BASE_URL}/projects?populate=*`, {
        headers: getHeaders(),
      });
      
      console.log('📡 Projects Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Projects API error:', response.status, errorText);
        throw new Error(`Failed to fetch projects: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Projects API response:', data);
      return data.data || [];
    } catch (error) {
      console.error('❌ Error fetching projects:', error);
      return [];
    }
  },

  // Get all achievements
  async getAchievements(): Promise<Achievement[]> {
    try {
      console.log('🔄 Fetching achievements from:', `${API_BASE_URL}/achievements?populate=*`);
      const response = await fetch(`${API_BASE_URL}/achievements?populate=*`, {
        headers: getHeaders(),
      });
      
      console.log('📡 Achievements Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Achievements API error:', response.status, errorText);
        throw new Error(`Failed to fetch achievements: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Achievements API response:', data);
      return data.data || [];
    } catch (error) {
      console.error('❌ Error fetching achievements:', error);
      return [];
    }
  },

  // Get all testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    try {
      console.log('🔄 Fetching testimonials from:', `${API_BASE_URL}/testimonials?populate=*`);
      const response = await fetch(`${API_BASE_URL}/testimonials?populate=*`, {
        headers: getHeaders(),
      });
      
      console.log('📡 Testimonials Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Testimonials API error:', response.status, errorText);
        throw new Error(`Failed to fetch testimonials: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Testimonials API response:', data);
      return data.data || [];
    } catch (error) {
      console.error('❌ Error fetching testimonials:', error);
      return [];
    }
  },

  // Submit contact form
  async submitContact(formData: ContactSubmission): Promise<void> {
    try {
      console.log('🔄 Submitting contact form...');
      const response = await fetch(`${API_BASE_URL}/contact-submissions`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          data: {
            ...formData,
            statuss: 'new'
          }
        }),
      });

      console.log('📡 Contact Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.text();
        console.error('❌ Contact API Error:', response.status, errorData);
        throw new Error(`Failed to submit contact form: ${response.status} ${response.statusText}`);
      }

      console.log('✅ Contact form submitted successfully');
    } catch (error) {
      console.error('❌ Contact submission error:', error);
      // For development/demo purposes, we'll simulate success if API is not available
      if (config.isDevelopment && error instanceof TypeError && error.message.includes('fetch')) {
        console.warn('🚧 API not available, simulating successful submission for development');
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
        return;
      }
      throw error;
    }
  },

  // Get single service by ID
  async getServiceById(id: number): Promise<StrapiService> {
    try {
      const response = await fetch(`${API_BASE_URL}/services/${id}?populate=*`, {
        headers: getHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch service');
      const data: { data: StrapiService } = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching service by ID:', error);
      throw error;
    }
  },

  // Get single project by ID
  async getProjectById(id: number): Promise<Project> {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}?populate=*`, {
        headers: getHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch project');
      const data: { data: Project } = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching project by ID:', error);
      throw error;
    }
  },

  // Get single achievement by ID
  async getAchievementById(id: number): Promise<Achievement> {
    try {
      const response = await fetch(`${API_BASE_URL}/achievements/${id}?populate=*`, {
        headers: getHeaders(),
      });
      if (!response.ok) throw new Error('Failed to fetch achievement');
      const data: { data: Achievement } = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching achievement by ID:', error);
      throw error;
    }
  },

  // Test API connection
  async testConnection(): Promise<boolean> {
    try {
      console.log('🧪 Testing API connection...');
      const response = await fetch(`${API_BASE_URL}/services`, {
        headers: getHeaders(),
      });
      const isOk = response.ok;
      console.log('🔌 API Connection test:', isOk ? '✅ SUCCESS' : '❌ FAILED');
      return isOk;
    } catch (error) {
      console.error('🔌 API Connection test: ❌ FAILED', error);
      return false;
    }
  }
};