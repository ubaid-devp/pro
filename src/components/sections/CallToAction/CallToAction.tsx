import React from 'react';
import styled from 'styled-components';

// Styled Components
const CTAContainer = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.dark} 0%, ${props => props.theme.colors.primary.blue} 100%);
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  position: relative;
  overflow: hidden;
`;

const CTAContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 2;
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: ${props => props.theme.spacing.md};
  
  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const CTASubtitle = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.lg};
  color: ${props => props.theme.colors.neutral.gray300};
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  
  @media (min-width: 768px) {
    font-size: 1.3rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const PrimaryCTAButton = styled.button`
  background-color: ${props => props.theme.colors.primary.accent};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.xl};
  border-radius: 8px;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.theme.colors.primary.accent};
  min-width: 200px;

  &:hover {
    background-color: transparent;
    color: ${props => props.theme.colors.primary.accent};
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
  }
`;

const SecondaryCTAButton = styled.button`
  background-color: transparent;
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.xl};
  border-radius: 8px;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.theme.colors.neutral.white};
  min-width: 200px;

  &:hover {
    background-color: ${props => props.theme.colors.neutral.white};
    color: ${props => props.theme.colors.primary.dark};
    transform: translateY(-3px);
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};
  margin-top: ${props => props.theme.spacing.xl};
  padding-top: ${props => props.theme.spacing.xl};
  border-top: 1px solid rgba(255, 255, 255, 0.2);

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const FeatureItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md};
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const FeatureTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: ${props => props.theme.spacing.xs};
  color: ${props => props.theme.colors.neutral.white};
`;

const FeatureDescription = styled.p`
  font-size: 0.95rem;
  color: ${props => props.theme.colors.neutral.gray300};
  line-height: 1.5;
  text-align: center;
`;

const ContactInfo = styled.div`
  display: flex;
  justify-content: center;
  gap: ${props => props.theme.spacing.xl};
  flex-wrap: wrap;
  margin-top: ${props => props.theme.spacing.lg};
  padding-top: ${props => props.theme.spacing.lg};
  border-top: 1px solid rgba(255, 255, 255, 0.2);
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  color: ${props => props.theme.colors.neutral.gray300};
  font-size: 1rem;
`;

// Component
const CallToAction: React.FC = () => {
  return (
    <CTAContainer>
      <CTAContent>
        <CTATitle>
          Ready to Start Your Construction Project?
        </CTATitle>
        
        <CTASubtitle>
          Let's build something extraordinary together. Get a free consultation and quote 
          for your next construction project. Our experts are ready to bring your vision to life.
        </CTASubtitle>
        
        <ButtonGroup>
          <PrimaryCTAButton>
            Get Free Quote
          </PrimaryCTAButton>
          <SecondaryCTAButton>
            Schedule Consultation
          </SecondaryCTAButton>
        </ButtonGroup>

        <FeaturesGrid>
          <FeatureItem>
            <FeatureIcon>💬</FeatureIcon>
            <FeatureTitle>Free Consultation</FeatureTitle>
            <FeatureDescription>
              Discuss your project with our experts at no cost
            </FeatureDescription>
          </FeatureItem>

          <FeatureItem>
            <FeatureIcon>⚡</FeatureIcon>
            <FeatureTitle>Quick Response</FeatureTitle>
            <FeatureDescription>
              Get a response within 24 hours of your inquiry
            </FeatureDescription>
          </FeatureItem>

          <FeatureItem>
            <FeatureIcon>📋</FeatureIcon>
            <FeatureTitle>Detailed Proposal</FeatureTitle>
            <FeatureDescription>
              Receive a comprehensive project proposal and timeline
            </FeatureDescription>
          </FeatureItem>
        </FeaturesGrid>
      </CTAContent>
    </CTAContainer>
  );
};

export default CallToAction;