import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { apiService, StrapiService } from '../../services/api/api';

// Styled Components
const ServicesPageContainer = styled.div`
  background-color: ${props => props.theme.colors.neutral.white};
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
  color: ${props => props.theme.colors.primary.dark};
  margin-bottom: ${props => props.theme.spacing.lg};
  text-align: center;
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme.colors.neutral.gray600};
  text-align: center;
  max-width: 600px;
  margin: 0 auto ${props => props.theme.spacing.xl};
  line-height: 1.6;
`;

// Timeline Components for Services
const TimelineSection = styled.section`
  background-color: ${props => props.theme.colors.neutral.gray100};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  border-radius: 12px;
  margin: ${props => props.theme.spacing.xl} 0;
`;

const Timeline = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  position: relative;

  &:before {
    content: '';
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 3px;
    height: 100%;
    background: linear-gradient(to bottom, 
      ${props => props.theme.colors.primary.blue}, 
      ${props => props.theme.colors.primary.accent}
    );
    
    @media (max-width: 768px) {
      left: 30px;
    }
  }
`;

const TimelineItem = styled.div`
  display: flex;
  margin-bottom: ${props => props.theme.spacing.xl};
  position: relative;

  &:nth-child(odd) {
    flex-direction: row;
    
    @media (max-width: 768px) {
      flex-direction: row;
    }
  }

  &:nth-child(even) {
    flex-direction: row-reverse;
    
    @media (max-width: 768px) {
      flex-direction: row;
    }
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const TimelineDot = styled.div`
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.blue} 0%, ${props => props.theme.colors.primary.accent} 100%);
  border-radius: 50%;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  border: 3px solid ${props => props.theme.colors.neutral.white};
  box-shadow: 0 0 0 3px ${props => props.theme.colors.primary.blue};
  
  @media (max-width: 768px) {
    left: 30px;
  }
`;

const TimelineContent = styled.div<{ $imageUrl?: string }>`
  background-color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.lg};
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  width: 45%;
  border: 2px solid ${props => props.theme.colors.neutral.gray300};
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  ${props => props.$imageUrl && `
    &:before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 120px;
      background-image: url(${props.$imageUrl});
      background-size: cover;
      background-position: center;
      opacity: 0.1;
      z-index: 1;
    }
  `}

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    border-color: ${props => props.theme.colors.primary.blue};
  }
  
  @media (max-width: 768px) {
    width: calc(100% - 60px);
    margin-left: 60px;
  }

  > * {
    position: relative;
    z-index: 2;
  }
`;

const ServiceHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ServiceIcon = styled.div`
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.blue} 0%, ${props => props.theme.colors.primary.dark} 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.8rem;
  font-weight: bold;
  flex-shrink: 0;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.theme.colors.primary.dark};
  margin-bottom: 0;
`;

const ServiceDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${props => props.theme.colors.neutral.gray600};
  margin-bottom: ${props => props.theme.spacing.md};
`;

const FeaturesList = styled.ul`
  list-style: none;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.xs};
  color: ${props => props.theme.colors.neutral.gray600};
  font-size: 0.95rem;

  &:before {
    content: '✓';
    color: ${props => props.theme.colors.primary.accent};
    font-weight: bold;
    flex-shrink: 0;
  }
`;

const ServiceButton = styled(Link)`
  background-color: ${props => props.theme.colors.primary.blue};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.lg};
  border-radius: 6px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.theme.colors.primary.blue};
  width: 100%;
  text-decoration: none;
  display: block;
  text-align: center;

  &:hover {
    background-color: transparent;
    color: ${props => props.theme.colors.primary.blue};
  }
`;

// Process Section Components
const ProcessSection = styled.section`
  background-color: ${props => props.theme.colors.neutral.gray100};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  border-radius: 12px;
  margin: ${props => props.theme.spacing.xl} 0;
`;

const ProcessGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const ProcessStep = styled.div`
  text-align: center;
  padding: ${props => props.theme.spacing.lg};
`;

const ProcessNumber = styled.div`
  width: 60px;
  height: 60px;
  background-color: ${props => props.theme.colors.primary.accent};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 auto ${props => props.theme.spacing.md};
`;

const ProcessTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${props => props.theme.colors.primary.dark};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const ProcessDescription = styled.p`
  font-size: 0.95rem;
  color: ${props => props.theme.colors.neutral.gray600};
  line-height: 1.5;
`;

// CTA Section Components
const CTASection = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.dark} 0%, ${props => props.theme.colors.primary.blue} 100%);
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  border-radius: 12px;
  text-align: center;
  margin-top: ${props => props.theme.spacing.xl};
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: ${props => props.theme.spacing.md};
  color: ${props => props.theme.colors.neutral.white};
`;

const CTASubtitle = styled.p`
  font-size: 1.2rem;
  color: ${props => props.theme.colors.neutral.gray300};
  margin-bottom: ${props => props.theme.spacing.lg};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CTAButton = styled(Link)`
  background-color: ${props => props.theme.colors.primary.accent};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.xl};
  border-radius: 8px;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.theme.colors.primary.accent};
  text-decoration: none;
  display: inline-block;
  text-align: center;

  &:hover {
    background-color: transparent;
    color: ${props => props.theme.colors.primary.accent};
    transform: translateY(-2px);
  }
`;

// Loading and Error Components
const LoadingSpinner = styled.div`
  display: inline-block;
  width: 50px;
  height: 50px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s ease-in-out infinite;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const ErrorMessage = styled.div`
  background-color: rgba(255, 0, 0, 0.1);
  border: 1px solid rgba(255, 0, 0, 0.3);
  border-radius: 8px;
  padding: ${props => props.theme.spacing.lg};
  margin: ${props => props.theme.spacing.lg} auto;
  max-width: 500px;
  text-align: center;
`;
// Component
const Services: React.FC = () => {
  const [services, setServices] = useState<StrapiService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const servicesData = await apiService.getServices();
        setServices(servicesData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load services');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Helper function to get image URL from Strapi media field
  const getImageUrl = (featuredImage: any): string => {
    if (!featuredImage?.data?.attributes?.url) return '';
    // Construct full URL for Strapi media
    const imageUrl = featuredImage.data.attributes.url;
    return imageUrl.startsWith('http') ? imageUrl : `${process.env.REACT_APP_STRAPI_URL || 'http://localhost:1337'}${imageUrl}`;
  };

  // Helper function to parse features safely
  const parseFeatures = (features: any): string[] => {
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

  const processSteps = [
    {
      step: 1,
      title: 'Consultation & Planning',
      description: 'We discuss your requirements, conduct site analysis, and create a detailed project plan.'
    },
    {
      step: 2,
      title: 'Design & Development',
      description: 'Our architects and engineers create comprehensive designs and technical specifications.'
    },
    {
      step: 3,
      title: 'Execution & Construction',
      description: 'Skilled teams implement the project with precision, quality control, and safety protocols.'
    },
    {
      step: 4,
      title: 'Handover & Support',
      description: 'We deliver the completed project and provide ongoing support and maintenance services.'
    }
  ];

  if (loading) {
    return (
      <ServicesPageContainer>
        <HeroSection>
          <HeroContent>
            <HeroTitle>Our Services</HeroTitle>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <LoadingSpinner />
              <p style={{ marginTop: '1rem', color: 'white' }}>Loading services...</p>
            </div>
          </HeroContent>
        </HeroSection>
      </ServicesPageContainer>
    );
  }

  if (error) {
    return (
      <ServicesPageContainer>
        <HeroSection>
          <HeroContent>
            <HeroTitle>Our Services</HeroTitle>
            <ErrorMessage>
              <p>Error: {error}</p>
              <button 
                onClick={() => window.location.reload()} 
                style={{
                  marginTop: '1rem',
                  padding: '0.5rem 1rem',
                  backgroundColor: '#1e40af',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Try Again
              </button>
            </ErrorMessage>
          </HeroContent>
        </HeroSection>
      </ServicesPageContainer>
    );
  }

  return (
    <ServicesPageContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Our Services</HeroTitle>
          <HeroSubtitle>
            Comprehensive construction and design solutions tailored to meet your unique needs.
            From concept to completion, we deliver excellence in every project.
          </HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <MainContent>
        {/* Services Timeline Section */}
        <Section>
          <SectionTitle>What We Offer</SectionTitle>
          <SectionSubtitle>
            Our comprehensive construction services delivered through a proven, structured process
            that ensures quality and client satisfaction at every stage.
          </SectionSubtitle>

          <TimelineSection>
            <Timeline>
              {services.map((service, index) => {
                // Get image URL safely using the helper function
                const imageUrl = getImageUrl(service.attributes.featuredimage);
                // Parse features safely
                const features = parseFeatures(service.attributes.features);

                return (
                  <TimelineItem key={service.id}>
                    <TimelineDot />
                    <TimelineContent $imageUrl={imageUrl}>
                      <ServiceHeader>
                        <ServiceIcon>{service.attributes.icon || '🏗️'}</ServiceIcon>
                        <div>
                          <ServiceTitle>{service.attributes.title}</ServiceTitle>
                          {service.attributes.shortDescription && (
                            <p style={{ 
                              color: '#6b7280', 
                              fontSize: '0.9rem',
                              marginTop: '0.25rem'
                            }}>
                              {service.attributes.shortDescription}
                            </p>
                          )}
                        </div>
                      </ServiceHeader>
                      <ServiceDescription>
                        {service.attributes.description}
                      </ServiceDescription>
                      {features.length > 0 && (
                        <FeaturesList>
                          {features.map((feature: string, featureIndex: number) => (
                            <FeatureItem key={featureIndex}>{feature}</FeatureItem>
                          ))}
                        </FeaturesList>
                      )}
                      <ServiceButton to="/contact">
                        Learn More About {service.attributes.title}
                      </ServiceButton>
                    </TimelineContent>
                  </TimelineItem>
                );
              })}
            </Timeline>
          </TimelineSection>
        </Section>

        {/* Process Section */}
        <ProcessSection>
          <SectionTitle>Our Work Process</SectionTitle>
          <ProcessGrid>
            {processSteps.map((step) => (
              <ProcessStep key={step.step}>
                <ProcessNumber>{step.step}</ProcessNumber>
                <ProcessTitle>{step.title}</ProcessTitle>
                <ProcessDescription>{step.description}</ProcessDescription>
              </ProcessStep>
            ))}
          </ProcessGrid>
        </ProcessSection>

        {/* CTA Section */}
        <CTASection>
          <CTATitle>Ready to Start Your Project?</CTATitle>
          <CTASubtitle>
            Let's discuss your construction needs and create a customized solution that exceeds your expectations.
          </CTASubtitle>
          <CTAButton to="/contact">
            Get Free Consultation
          </CTAButton>
        </CTASection>
      </MainContent>
    </ServicesPageContainer>
  );
};

export default Services;