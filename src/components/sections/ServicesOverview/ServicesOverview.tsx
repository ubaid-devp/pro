import React, { useState } from 'react';
import styled from 'styled-components';
import { FocusAnimation } from '../../FocusAnimation/FocusAnimation';
import { Link } from 'react-router-dom';
import { Service } from '../../../types';

// Styled Components
const ServicesContainer = styled.section`
  background-color: ${props => props.theme.colors.neutral.gray100};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
`;

const ServicesContent = styled.div`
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

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const ImageContainer = styled.div<{ $imageUrl: string }>`
  width: 100%;
  height: 200px;
  background: 
    linear-gradient(
      rgba(0, 0, 0, 0.3),
      rgba(0, 0, 0, 0.5)
    ),
    url('${props => props.$imageUrl}') center/cover;
  border-radius: 12px;
  margin-bottom: ${props => props.theme.spacing.md};
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      ${props => props.theme.colors.primary.blue}30,
      ${props => props.theme.colors.primary.accent}30
    );
    opacity: 0;
    transition: opacity 0.3s ease;
  }
`;

const ServiceIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, 
    ${props => props.theme.colors.primary.blue}, 
    ${props => props.theme.colors.primary.dark}
  );
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -60px auto ${props => props.theme.spacing.md} auto;
  color: white;
  font-size: 2rem;
  font-weight: bold;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
  z-index: 2;
  border: 4px solid ${props => props.theme.colors.background};
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const ServiceTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.sm};
  transition: color 0.3s ease;
`;

const ServiceDescription = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.md};
  transition: color 0.3s ease;
`;

const LearnMoreButton = styled(Link)`
  background-color: transparent;
  color: ${props => props.theme.colors.primary.blue};
  border: 2px solid ${props => props.theme.colors.primary.blue};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.lg};
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  text-align: center;
  width: 100%;

  &:hover {
    background-color: ${props => props.theme.colors.primary.blue};
    color: ${props => props.theme.colors.neutral.white};
    transform: translateY(-2px);
  }
`;

const ServiceCard = styled.div`
  background: ${props => props.theme.colors.background};
  border-radius: 16px;
  padding: ${props => props.theme.spacing.lg};
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid ${props => props.theme.colors.neutral.gray300};
  transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
  overflow: hidden;
  cursor: pointer;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      ${props => props.theme.colors.primary.blue}15,
      ${props => props.theme.colors.primary.accent}15
    );
    opacity: 0;
    transition: opacity 0.3s ease;
    border-radius: 16px;
  }

  &:hover {
    transform: translateY(-12px) scale(1.03);
    box-shadow: 
      0 20px 40px rgba(0, 0, 0, 0.15),
      0 0 0 1px ${props => props.theme.colors.primary.accent}30;
    
    &::before {
      opacity: 1;
    }

    ${ServiceIcon} {
      transform: scale(1.1) rotate(5deg);
      background: linear-gradient(135deg, 
        ${props => props.theme.colors.primary.accent}, 
        ${props => props.theme.colors.primary.blue}
      );
    }

    ${ServiceTitle} {
      color: ${props => props.theme.colors.primary.blue};
    }

    ${ImageContainer} {
      transform: scale(1.05);
      &::after {
        opacity: 0.7;
      }
    }
  }
`;

const CTAWrapper = styled.div`
  text-align: center;
  margin-top: ${props => props.theme.spacing.xl};
  padding-top: ${props => props.theme.spacing.lg};
  border-top: 1px solid ${props => props.theme.colors.neutral.gray300};
`;

const ViewAllButton = styled(Link)`
  background-color: ${props => props.theme.colors.primary.accent};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.xl};
  border-radius: 8px;
  font-weight: 600;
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

// Component
const ServicesOverview: React.FC = () => {
  const [focusedCard, setFocusedCard] = useState<number | null>(null);

  const services: Service[] = [
    {
      id: 1,
      title: 'Commercial Construction',
      description: 'State-of-the-art commercial buildings, offices, and business complexes designed for functionality and aesthetics.',
      icon: '🏢',
      imageUrl: 'https://images.unsplash.com/photo-1614366324821-cfa7713a5163?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=813'
    },
    {
      id: 2,
      title: 'Interior Designing',
      description: 'Transform your spaces with innovative interior designs that blend beauty with practicality and comfort.',
      icon: '🎨',
      imageUrl: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 3,
      title: 'Project Planning & Consultation',
      description: 'Expert project management and consultation services to ensure your vision becomes reality efficiently.',
      icon: '📊',
      imageUrl: 'https://plus.unsplash.com/premium_photo-1661335257817-4552acab9656?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=871'
    },
    {
      id: 4,
      title: 'Road & Infrastructure',
      description: 'Robust infrastructure development including roads, bridges, and public utility projects.',
      icon: '🛣️',
      imageUrl: 'https://images.unsplash.com/photo-1706712637075-f47fb47548f2?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=774'
    }
  ];

  return (
    <ServicesContainer>
      <ServicesContent>
        <SectionHeader>
          <SectionTitle>Our Services</SectionTitle>
          <SectionSubtitle>
            Comprehensive construction solutions tailored to meet your unique needs.
            From concept to completion, we deliver excellence in every project.
          </SectionSubtitle>
        </SectionHeader>

        <ServicesGrid>
          {services.map((service) => (
            <FocusAnimation
              key={service.id}
              isFocused={focusedCard === service.id}
              onBlur={() => setFocusedCard(null)}
            >
              <ServiceCard
                onMouseEnter={() => setFocusedCard(service.id)}
                onMouseLeave={() => setFocusedCard(null)} 
                onFocus={() => setFocusedCard(service.id)}
                onBlur={() => setFocusedCard(null)}
              >
                <ImageContainer $imageUrl={service.imageUrl} />
                <ServiceIcon>{service.icon}</ServiceIcon>
                <ServiceTitle>{service.title}</ServiceTitle>
                <ServiceDescription>{service.description}</ServiceDescription>
                <LearnMoreButton to="/services">
                  Learn More
                </LearnMoreButton>
              </ServiceCard>
            </FocusAnimation>
          ))}
        </ServicesGrid>

        <CTAWrapper>
          <ViewAllButton to="/services">
            View All Services
          </ViewAllButton>
        </CTAWrapper>
      </ServicesContent>
    </ServicesContainer>
  );
};

export default ServicesOverview;
