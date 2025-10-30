import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fadeInUp, fadeInLeft, fadeInRight } from '../../../styles/animations/animations';

// Styled Components
const HeroContainer = styled.section`
  background: linear-gradient(
      rgba(26, 66, 177, 0.85), 
      rgba(17, 29, 56, 0.9)
    ),
    url('https://images.unsplash.com/photo-1620413810267-57608544e5a4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=868&q=80') center/cover;
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  min-height: 70vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;

  @media (min-width: 768px) {
    min-height: 80vh;
    padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
`;

const HeroTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: ${props => props.theme.spacing.md};
  animation: ${fadeInUp} 0.8s ease-out;
  
  @media (min-width: 768px) {
    font-size: 3.5rem;
    animation: ${fadeInUp} 1s ease-out;
  }
  
  @media (min-width: 1024px) {
    font-size: 4rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.lg};
  color: ${props => props.theme.colors.neutral.gray300};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;
  
  @media (min-width: 768px) {
    font-size: 1.25rem;
    animation: ${fadeInUp} 1s ease-out 0.3s both;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
  justify-content: center;
  flex-wrap: wrap;
  animation: ${fadeInUp} 0.8s ease-out 0.4s both;
`;

const PrimaryButton = styled(Link)`
  background-color: ${props => props.theme.colors.primary.accent};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.lg};
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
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

const SecondaryButton = styled(Link)`
  background-color: transparent;
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.lg};
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.theme.colors.neutral.white};
  text-decoration: none;
  display: inline-block;
  text-align: center;

  &:hover {
    background-color: ${props => props.theme.colors.neutral.white};
    color: ${props => props.theme.colors.primary.dark};
    transform: translateY(-2px);
  }
`;

const StatsContainer = styled.div`
  display: none;
  
  @media (min-width: 768px) {
    display: flex;
    justify-content: center;
    gap: ${props => props.theme.spacing.xl};
    margin-top: ${props => props.theme.spacing.xl};
    padding-top: ${props => props.theme.spacing.lg};
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    animation: ${fadeInUp} 0.8s ease-out 0.6s both;
  }
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.theme.colors.primary.accent};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: ${props => props.theme.colors.neutral.gray300};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

// Component
const Hero: React.FC = () => {
  return (
    <HeroContainer>
      <HeroContent>
        <HeroTitle>
          Building Dreams,
          <br />
          <span style={{ color: '#f59e0b' }}>Constructing Excellence</span>
        </HeroTitle>

        <HeroSubtitle>
          PrimeBuild Constructions - Your trusted partner for innovative construction solutions.
          We deliver quality, safety, and precision in every project, from commercial complexes
          to infrastructure development.
        </HeroSubtitle>

        <ButtonGroup>
          <PrimaryButton to="/contact">
            Start Your Project
          </PrimaryButton>
          <SecondaryButton to="/achievements">
            View Our Work
          </SecondaryButton>
        </ButtonGroup>

        <StatsContainer>
          <StatItem>
            <StatNumber>250+</StatNumber>
            <StatLabel>Projects Completed</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>15+</StatNumber>
            <StatLabel>Years Experience</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>50+</StatNumber>
            <StatLabel>Expert Team</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>24/7</StatNumber>
            <StatLabel>Support</StatLabel>
          </StatItem>
        </StatsContainer>
      </HeroContent>
    </HeroContainer>
  );
};

export default Hero;