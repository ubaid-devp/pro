export interface NavItem {
  name: string;
  href: string;
  current: boolean;
}

export interface Navigation {
  items: NavItem[];
}

// Service types
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string; // We'll use icon names for now
  imageUrl: string; // Required image URL for service
  features?: string[];
}

export interface Services {
  services: Service[];
}

// Project types
export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  imageUrl: string; // Placeholder for now
}

export interface Projects {
  featured: Project[];
}

// Company info types
export interface CompanyInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  logo: string;
}

export interface SocialMedia {
  platform: string;
  url: string;
  icon: string;
}

// Contact form types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  service: string;
}

export interface StrapiContactPayload {
  data: {
    name: string;
    email: string;
    phone: string;
    message: string;
    service: string;
    statuss: string;
  };
}

// Achievement types
export interface Achievement {
  id: number;
  title: string;
  description: string;
  year: number;
  icon: string;
}

export interface Achievements {
  achievements: Achievement[];
}

// Testimonial types
export interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
}

export interface Testimonials {
  testimonials: Testimonial[];
}
