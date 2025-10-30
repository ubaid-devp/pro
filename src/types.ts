// Local types for components using static data
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
}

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

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  service?: string;
}
