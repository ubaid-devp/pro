import { useState, useEffect } from 'react';
import { apiService, StrapiService, Project, Achievement, Testimonial } from '../services/api/api';

export const useStrapiData = () => {
  const [services, setServices] = useState<StrapiService[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [servicesData, projectsData, achievementsData, testimonialsData] = await Promise.all([
          apiService.getServices(),
          apiService.getProjects(),
          apiService.getAchievements(),
          apiService.getTestimonials()
        ]);

        setServices(servicesData);
        setProjects(projectsData);
        setAchievements(achievementsData);
        setTestimonials(testimonialsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return {
    services,
    projects,
    achievements,
    testimonials,
    loading,
    error
  };
};