import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { apiService, Project } from '../../../services/api/api';

// Styled Components
const ProjectsContainer = styled.section`
  background-color: ${props => props.theme.colors.background};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
`;

const ProjectsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.sm};
  
  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme.colors.text.secondary};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const FilterButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.lg};
  flex-wrap: wrap;
`;

const FilterButton = styled.button<{ $active: boolean }>`
  background-color: ${props => props.$active ?
    props.theme.colors.primary.blue :
    props.theme.colors.neutral.gray100};
  color: ${props => props.$active ?
    props.theme.colors.neutral.white :
    props.theme.colors.neutral.gray600};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.lg};
  border-radius: 25px;
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.$active ?
    props.theme.colors.primary.blue :
    'transparent'};

  &:hover {
    background-color: ${props => props.$active ?
    props.theme.colors.primary.blue :
    props.theme.colors.primary.accent};
    color: ${props => props.theme.colors.neutral.white};
    transform: translateY(-2px);
  }
`;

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
  transition: all 0.3s ease;
  border: 1px solid ${props => props.theme.colors.neutral.gray300};

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  }
`;

const ProjectImage = styled.div<{ $imageUrl?: string }>`
  width: 100%;
  height: 250px;
  background: ${props => props.$imageUrl 
    ? `url(${props.$imageUrl}) center/cover` 
    : `linear-gradient(135deg, ${props.theme.colors.primary.blue} 0%, ${props.theme.colors.primary.dark} 100%)`}; // CHANGED: Added gradient fallback
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.neutral.white};
  font-size: 1.5rem; // CHANGED: Larger font for icon
  position: relative;
`;

const ProjectCategory = styled.span`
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

const ProjectInfo = styled.div`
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
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ViewProjectButton = styled(Link)`
  background-color: transparent;
  color: ${props => props.theme.colors.primary.blue};
  border: 2px solid ${props => props.theme.colors.primary.blue};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.lg};
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  cursor: pointer;
  width: 100%;
  text-decoration: none;
  display: block;
  text-align: center;

  &:hover {
    background-color: ${props => props.theme.colors.primary.blue};
    color: ${props => props.theme.colors.neutral.white};
  }
`;

const CTAWrapper = styled.div`
  text-align: center;
  margin-top: ${props => props.theme.spacing.xl};
  padding-top: ${props => props.theme.spacing.lg};
  border-top: 1px solid ${props => props.theme.colors.neutral.gray300};
`;

const ViewAllProjectsButton = styled(Link)`
  background-color: ${props => props.theme.colors.primary.blue};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.xl};
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.theme.colors.primary.blue};
  text-decoration: none;
  display: inline-block;
  text-align: center;

  &:hover {
    background-color: transparent;
    color: ${props => props.theme.colors.primary.blue};
    transform: translateY(-2px);
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: ${props => props.theme.colors.text.secondary};
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #dc2626;
  background-color: #fef2f2;
  border-radius: 8px;
  margin: 1rem 0;
`;

// Component
const FeaturedProjects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const projectsData = await apiService.getProjects();
        // CHANGED: Filter out invalid projects
        const validProjects = projectsData.filter(project => 
          project?.attributes?.site && project?.attributes?.category
        );
        setProjects(validProjects);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // CHANGED: Safe helper functions
  const getProjectCategory = (project: Project): string => {
    return project?.attributes?.category || 'Uncategorized';
  };

  const getProjectSite = (project: Project): string => {
    return project?.attributes?.site || 'Unnamed Project';
  };

  const getProjectDescription = (project: Project): string => {
    if (typeof project?.attributes?.description === 'string') {
      return project.attributes.description;
    }
    return 'Professional construction project completed with excellence.';
  };

  const getImageUrl = (project: Project): string | undefined => {
    return project?.attributes?.featuredimage?.data?.[0]?.attributes?.url;
  };

  // CHANGED: Safe category extraction
  const categories = ['All', ...new Set(
    projects.map(project => getProjectCategory(project))
  )];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => getProjectCategory(project) === activeFilter);

  if (loading) {
    return (
      <ProjectsContainer>
        <ProjectsContent>
          <SectionHeader>
            <SectionTitle>Featured Projects</SectionTitle>
            <LoadingMessage>Loading projects...</LoadingMessage>
          </SectionHeader>
        </ProjectsContent>
      </ProjectsContainer>
    );
  }

  if (error) {
    return (
      <ProjectsContainer>
        <ProjectsContent>
          <SectionHeader>
            <SectionTitle>Featured Projects</SectionTitle>
            <ErrorMessage>Error: {error}</ErrorMessage>
          </SectionHeader>
        </ProjectsContent>
      </ProjectsContainer>
    );
  }

  return (
    <ProjectsContainer>
      <ProjectsContent>
        <SectionHeader>
          <SectionTitle>Featured Projects</SectionTitle>
          <SectionSubtitle>
            Explore our portfolio of successful construction projects that showcase
            our commitment to quality, innovation, and excellence.
          </SectionSubtitle>
        </SectionHeader>

        {projects.length > 0 && (
          <>
            <FilterButtons>
              {categories.map(category => (
                <FilterButton
                  key={category}
                  $active={activeFilter === category}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </FilterButton>
              ))}
            </FilterButtons>

            <ProjectsGrid>
              {filteredProjects.map(project => (
                <ProjectCard key={project.id}>
                  <ProjectImage $imageUrl={getImageUrl(project)}>
                    {/* CHANGED: Show icon when no image */}
                    {!getImageUrl(project) && '🏗️'}
                    <ProjectCategory>{getProjectCategory(project)}</ProjectCategory>
                  </ProjectImage>
                  <ProjectInfo>
                    <ProjectTitle>{getProjectSite(project)}</ProjectTitle>
                    <ProjectDescription>{getProjectDescription(project)}</ProjectDescription>
                    <ViewProjectButton to="/achievements">
                      View Project Details
                    </ViewProjectButton>
                  </ProjectInfo>
                </ProjectCard>
              ))}
            </ProjectsGrid>

            <CTAWrapper>
              <ViewAllProjectsButton to="/achievements">
                View All Projects
              </ViewAllProjectsButton>
            </CTAWrapper>
          </>
        )}

        {projects.length === 0 && !loading && (
          <LoadingMessage>
            No projects found. Please check back later.
          </LoadingMessage>
        )}
      </ProjectsContent>
    </ProjectsContainer>
  );
};

export default FeaturedProjects;