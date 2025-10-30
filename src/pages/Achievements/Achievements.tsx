import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { apiService, Achievement, Project, Testimonial } from '../../services/api/api';

// Styled Components
const AchievementsPageContainer = styled.div`
  background-color: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text.primary};
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.dark} 0%, ${props => props.theme.colors.primary.blue} 100%);
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: ${props => props.theme.spacing.md};
  color: white;
  
  @media (min-width: 768px) {
    font-size: 3.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  color: ${props => props.theme.colors.neutral.gray300};
  line-height: 1.6;
`;

const MainContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
`;

const Section = styled.section`
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
  text-align: center;
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme.colors.text.secondary};
  text-align: center;
  max-width: 600px;
  margin: 0 auto ${props => props.theme.spacing.xl};
  line-height: 1.6;
`;

// Achievements Grid
const AchievementsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const AchievementCard = styled.div`
  background-color: ${props => props.theme.colors.neutral.white};
  border-radius: 12px;
  padding: ${props => props.theme.spacing.lg};
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border: 1px solid ${props => props.theme.colors.neutral.gray300};
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  }
`;

const AchievementImage = styled.div<{ $imageUrl?: string }>`
  width: 80px;
  height: 80px;
  background: ${props => props.$imageUrl 
    ? `url(${props.$imageUrl}) center/cover` 
    : `linear-gradient(135deg, ${props.theme.colors.primary.blue} 0%, ${props.theme.colors.primary.dark} 100%)`};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${props => props.theme.spacing.md};
  color: white;
  font-size: 2rem;
  font-weight: bold;
`;

const AchievementYear = styled.div`
  position: absolute;
  top: ${props => props.theme.spacing.md};
  right: ${props => props.theme.spacing.md};
  background-color: ${props => props.theme.colors.primary.accent};
  color: ${props => props.theme.colors.neutral.white};
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const AchievementTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const AchievementDescription = styled.p`
  font-size: 0.95rem;
  color: ${props => props.theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const CategoryBadge = styled.div`
  display: inline-block;
  background-color: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.primary.dark};
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

// Projects Grid
const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const ProjectCard = styled.div`
  background-color: ${props => props.theme.colors.neutral.white};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border: 1px solid ${props => props.theme.colors.neutral.gray300};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  }
`;

const ProjectImage = styled.div<{ $imageUrl?: string }>`
  width: 100%;
  height: 200px;
  background: ${props => props.$imageUrl 
    ? `url(${props.$imageUrl}) center/cover` 
    : `linear-gradient(135deg, ${props.theme.colors.primary.blue} 0%, ${props.theme.colors.primary.dark} 100%)`};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
`;

const ProjectContent = styled.div`
  padding: ${props => props.theme.spacing.lg};
`;

const ProjectTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const ProjectDescription = styled.p`
  font-size: 0.95rem;
  color: ${props => props.theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const ProjectMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: ${props => props.theme.spacing.sm};
`;

const ProjectMetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: ${props => props.theme.colors.text.secondary};

  strong {
    color: ${props => props.theme.colors.text.primary};
    min-width: 70px;
  }
`;

const ProjectCategoryBadge = styled.span`
  position: absolute;
  top: ${props => props.theme.spacing.sm};
  right: ${props => props.theme.spacing.sm};
  background-color: ${props => props.theme.colors.primary.accent};
  color: ${props => props.theme.colors.neutral.white};
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

// Testimonials Grid
const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const TestimonialCard = styled.div`
  background-color: ${props => props.theme.colors.neutral.white};
  border-radius: 12px;
  padding: ${props => props.theme.spacing.lg};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border: 1px solid ${props => props.theme.colors.neutral.gray300};
`;

const TestimonialText = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.md};
  font-style: italic;
`;

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
`;

const AuthorAvatar = styled.div<{ $photoUrl?: string }>`
  width: 50px;
  height: 50px;
  background: ${props => props.$photoUrl 
    ? `url(${props.$photoUrl}) center/cover` 
    : `linear-gradient(135deg, ${props.theme.colors.primary.blue} 0%, ${props.theme.colors.primary.dark} 100%)`};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  flex-shrink: 0;
`;

const AuthorInfo = styled.div`
  flex: 1;
`;

const AuthorName = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: 2px;
`;

const AuthorCompany = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.colors.text.secondary};
`;

const Rating = styled.div`
  display: flex;
  gap: 2px;
  margin-top: 4px;
`;

const Star = styled.span<{ $filled: boolean }>`
  color: ${props => props.$filled ? '#fbbf24' : '#d1d5db'};
  font-size: 1rem;
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: ${props => props.theme.colors.text.secondary};
  font-size: 1.1rem;
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 1.5rem;
  color: #dc2626;
  background-color: #fef2f2;
  border-radius: 8px;
  margin: 1rem 0;
  border: 1px solid #fecaca;
`;

// Stats Section
const StatsSection = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.dark} 0%, ${props => props.theme.colors.primary.blue} 100%);
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  border-radius: 12px;
  text-align: center;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${props => props.theme.spacing.lg};
  max-width: 800px;
  margin: 0 auto;

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary.accent};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: ${props => props.theme.colors.neutral.gray300};
`;

// Component
const Achievements: React.FC = () => {
  const [achievements, setAchievements] = useState<(Achievement | any)[]>([]);
  const [projects, setProjects] = useState<(Project | any)[]>([]);
  const [testimonials, setTestimonials] = useState<(Testimonial | any)[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch all data
        const [achievementsData, projectsData, testimonialsData] = await Promise.all([
          apiService.getAchievements(),
          apiService.getProjects(),
          apiService.getTestimonials()
        ]);
        
        // FIXED: Filter invalid data
        setAchievements(achievementsData.filter((a: any) => a?.title || a?.attributes?.title));
        setProjects(projectsData.filter((p: any) => p?.title || p?.attributes?.site));
        setTestimonials(testimonialsData.filter((t: any) => t?.client_name || t?.attributes?.client_name));
        
      } catch (err) {
        setError('Failed to load data. Please check if Strapi is running.');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ADDED: Safe helper functions
  const getAchievementTitle = (achievement: Achievement | any): string => {
    return achievement?.title || achievement?.attributes?.title || 'Achievement';
  };

  const getAchievementDescription = (achievement: Achievement | any): string => {
    return achievement?.description || achievement?.attributes?.description || 'No description available';
  };

  const getAchievementYear = (achievement: Achievement | any): number => {
    const year = achievement?.year || achievement?.attributes?.year;
    return year ? parseInt(year) : new Date().getFullYear();
  };

  const getAchievementCategory = (achievement: Achievement | any): string => {
    return achievement?.category || achievement?.attributes?.category || 'General';
  };

  const getAchievementImageUrl = (achievement: Achievement | any): string | undefined => {
    const imageUrl = achievement?.image?.url || achievement?.attributes?.image?.data?.attributes?.url;
    if (!imageUrl) return undefined;
    return imageUrl.startsWith('http') ? imageUrl : `${process.env.REACT_APP_STRAPI_URL || 'http://localhost:1337'}${imageUrl}`;
  };

  const getProjectSite = (project: Project | any): string => {
    return project?.title || project?.attributes?.site || 'Project';
  };

  const getProjectDescription = (project: Project | any): string => {
    const description = project?.description || project?.attributes?.description;
    if (typeof description === 'string') {
      return description;
    }
    if (Array.isArray(description) && description.length > 0) {
      // Handle rich text format
      return description.map((block: any) => {
        if (block.type === 'paragraph' && block.children) {
          return block.children.map((child: any) => child.text || '').join('');
        }
        return '';
      }).join('\n');
    }
    return 'Professional construction project completed with excellence.';
  };

  const getProjectCategory = (project: Project | any): string => {
    return project?.category || project?.attributes?.category || 'Construction';
  };

  const getProjectClient = (project: Project | any): string => {
    return project?.client || project?.attributes?.client || 'Client';
  };

  const getProjectLocation = (project: Project | any): string => {
    return project?.location || project?.attributes?.location || 'Location';
  };

  const getProjectImageUrl = (project: Project | any): string | undefined => {
    const imageUrl = project?.attributes?.featuredimage?.data?.[0]?.attributes?.url;
    if (!imageUrl) return undefined;
    return imageUrl.startsWith('http') ? imageUrl : `${process.env.REACT_APP_STRAPI_URL || 'http://localhost:1337'}${imageUrl}`;
  };

  const getTestimonialName = (testimonial: Testimonial | any): string => {
    return testimonial?.client_name || testimonial?.attributes?.client_name || 'Client';
  };

  const getTestimonialCompany = (testimonial: Testimonial | any): string => {
    return testimonial?.company || testimonial?.attributes?.company || 'Company';
  };

  const getTestimonialText = (testimonial: Testimonial | any): string => {
    return testimonial?.testimonia || testimonial?.attributes?.testimonia || 'Great service!';
  };

  const getTestimonialRating = (testimonial: Testimonial | any): number => {
    return testimonial?.rating || testimonial?.attributes?.rating || 5;
  };

  const getTestimonialPhotoUrl = (testimonial: Testimonial | any): string | undefined => {
    const photoUrl = testimonial?.attributes?.photo?.data?.attributes?.url;
    if (!photoUrl) return undefined;
    return photoUrl.startsWith('http') ? photoUrl : `${process.env.REACT_APP_STRAPI_URL || 'http://localhost:1337'}${photoUrl}`;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star key={index} $filled={index < rating}>★</Star>
    ));
  };

  // Fallback data for demonstration
  const fallbackAchievements = [
    {
      id: 1,
      attributes: {
        title: '250+ Projects Milestone',
        description: 'Successfully completed over 250 construction projects across various sectors.',
        year: 2023,
        category: 'Industry Achievements',
        image: undefined,
        createdAt: '',
        updatedAt: '',
        publishedAt: ''
      }
    },
    {
      id: 2,
      attributes: {
        title: 'Quality Excellence Award',
        description: 'Recognized for outstanding quality standards in construction projects.',
        year: 2022,
        category: 'Industry Achievements',
        image: undefined,
        createdAt: '',
        updatedAt: '',
        publishedAt: ''
      }
    }
  ];

  const fallbackProjects = [
    {
      id: 1,
      attributes: {
        site: 'Commercial Complex',
        slug: 'commercial-complex',
        description: 'A modern commercial complex with sustainable design features and advanced infrastructure.',
        category: 'Commercial Construction',
        client: 'ABC Corporation',
        location: 'Karachi, Pakistan',
        completionDate: '2023-12-15',
        featuredimage: undefined,
        createdAt: '',
        updatedAt: '',
        publishedAt: ''
      }
    },
    {
      id: 2,
      attributes: {
        site: 'Residential Tower',
        slug: 'residential-tower',
        description: '45-story luxury residential tower with premium amenities and panoramic views.',
        category: 'Residential Construction',
        client: 'Skyline Developers',
        location: 'Lahore, Pakistan',
        completionDate: '2023-08-20',
        featuredimage: undefined,
        createdAt: '',
        updatedAt: '',
        publishedAt: ''
      }
    }
  ];

  const fallbackTestimonials = [
    {
      id: 1,
      attributes: {
        client_name: 'John Smith',
        company: 'ABC Corporation',
        testimonia: 'PrimeBuild delivered exceptional quality and completed our project ahead of schedule. Highly recommended!',
        rating: 5,
        photo: undefined,
        createdAt: '',
        updatedAt: '',
        publishedAt: ''
      }
    },
    {
      id: 2,
      attributes: {
        client_name: 'Sarah Johnson',
        company: 'Skyline Developers',
        testimonia: 'Professional team, excellent workmanship, and great attention to detail. Will definitely work with them again.',
        rating: 5,
        photo: undefined,
        createdAt: '',
        updatedAt: '',
        publishedAt: ''
      }
    }
  ];

  const displayAchievements = achievements.length > 0 ? achievements : fallbackAchievements;
  const displayProjects = projects.length > 0 ? projects : fallbackProjects;
  const displayTestimonials = testimonials.length > 0 ? testimonials : fallbackTestimonials;

  if (loading) {
    return (
      <AchievementsPageContainer>
        <HeroSection>
          <HeroContent>
            <HeroTitle>Our Achievements</HeroTitle>
            <LoadingMessage>Loading achievements, projects, and testimonials...</LoadingMessage>
          </HeroContent>
        </HeroSection>
      </AchievementsPageContainer>
    );
  }

  return (
    <AchievementsPageContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Our Achievements</HeroTitle>
          <HeroSubtitle>
            Celebrating our milestones, showcasing our projects, and sharing client success stories 
            that demonstrate our commitment to excellence in construction.
          </HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <MainContent>
        {error && (
          <ErrorMessage>
            {error}
          </ErrorMessage>
        )}

        {/* Achievements Section */}
        <Section>
          <SectionTitle>Awards & Recognition</SectionTitle>
          <SectionSubtitle>
            Our dedication to quality, innovation, and client satisfaction has been recognized 
            through numerous industry awards and certifications.
          </SectionSubtitle>
          
          <AchievementsGrid>
            {displayAchievements.map((achievement) => (
              <AchievementCard key={achievement.id}>
                <AchievementImage $imageUrl={getAchievementImageUrl(achievement)}>
                  {!getAchievementImageUrl(achievement) && '🏆'}
                </AchievementImage>
                <AchievementYear>{getAchievementYear(achievement)}</AchievementYear>
                <AchievementTitle>{getAchievementTitle(achievement)}</AchievementTitle>
                <AchievementDescription>
                  {getAchievementDescription(achievement)}
                </AchievementDescription>
                <CategoryBadge>
                  {getAchievementCategory(achievement)}
                </CategoryBadge>
              </AchievementCard>
            ))}
          </AchievementsGrid>
        </Section>

        {/* Featured Projects Section */}
        <Section>
          <SectionTitle>Featured Projects</SectionTitle>
          <SectionSubtitle>
            Explore some of our most successful and innovative construction projects that showcase our expertise.
          </SectionSubtitle>
          
          <ProjectsGrid>
            {displayProjects.map((project) => (
              <ProjectCard key={project.id}>
                <ProjectImage $imageUrl={getProjectImageUrl(project)}>
                  {!getProjectImageUrl(project) && '🏗️'}
                  {/* ADDED: Project category badge */}
                  <ProjectCategoryBadge>{getProjectCategory(project)}</ProjectCategoryBadge>
                </ProjectImage>
                <ProjectContent>
                  <ProjectTitle>{getProjectSite(project)}</ProjectTitle>
                  <ProjectDescription>
                    {getProjectDescription(project)}
                  </ProjectDescription>
                  <ProjectMeta>
                    <ProjectMetaItem>
                      <strong>Client:</strong> {getProjectClient(project)}
                    </ProjectMetaItem>
                    <ProjectMetaItem>
                      <strong>Location:</strong> {getProjectLocation(project)}
                    </ProjectMetaItem>
                    {project.attributes.completionDate && (
                      <ProjectMetaItem>
                        <strong>Completed:</strong> {new Date(project.attributes.completionDate).toLocaleDateString()}
                      </ProjectMetaItem>
                    )}
                  </ProjectMeta>
                </ProjectContent>
              </ProjectCard>
            ))}
          </ProjectsGrid>
        </Section>

        {/* Testimonials Section */}
        <Section>
          <SectionTitle>Client Testimonials</SectionTitle>
          <SectionSubtitle>
            Hear what our clients have to say about their experience working with PrimeBuild Constructions.
          </SectionSubtitle>
          
          <TestimonialsGrid>
            {displayTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id}>
                <TestimonialText>
                  "{getTestimonialText(testimonial)}"
                </TestimonialText>
                <TestimonialAuthor>
                  <AuthorAvatar $photoUrl={getTestimonialPhotoUrl(testimonial)}>
                    {!getTestimonialPhotoUrl(testimonial) &&
                      getTestimonialName(testimonial).split(' ').map(n => n[0]).join('')}
                  </AuthorAvatar>
                  <AuthorInfo>
                    <AuthorName>{getTestimonialName(testimonial)}</AuthorName>
                    <AuthorCompany>{getTestimonialCompany(testimonial)}</AuthorCompany>
                    <Rating>
                      {renderStars(getTestimonialRating(testimonial))}
                    </Rating>
                  </AuthorInfo>
                </TestimonialAuthor>
              </TestimonialCard>
            ))}
          </TestimonialsGrid>
        </Section>

        {/* Statistics Section */}
        <StatsSection>
          <SectionTitle style={{ color: 'white', marginBottom: '2rem' }}>By The Numbers</SectionTitle>
          <StatsGrid>
            <StatItem>
              <StatNumber>15+</StatNumber>
              <StatLabel>Years Experience</StatLabel>
            </StatItem>
            <StatItem>
              <StatNumber>250+</StatNumber>
              <StatLabel>Projects Completed</StatLabel>
            </StatItem>
            <StatItem>
              <StatNumber>50+</StatNumber>
              <StatLabel>Expert Team</StatLabel>
            </StatItem>
            <StatItem>
              <StatNumber>98%</StatNumber>
              <StatLabel>Client Satisfaction</StatLabel>
            </StatItem>
          </StatsGrid>
        </StatsSection>
      </MainContent>
    </AchievementsPageContainer>
  );
};

export default Achievements;