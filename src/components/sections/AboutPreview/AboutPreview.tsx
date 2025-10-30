import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

// Styled Components
const AboutContainer = styled.section`
  background-color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
`;

const AboutContent = styled.div`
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
  color: ${props => props.theme.colors.primary.dark};
  margin-bottom: ${props => props.theme.spacing.sm};
  
  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme.colors.neutral.gray600};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: ${props => props.theme.spacing.xl};
  }
`;

const AboutText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const CompanyName = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.theme.colors.primary.blue};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: ${props => props.theme.colors.neutral.gray600};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.md};
  margin-top: ${props => props.theme.spacing.md};

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${props => props.theme.spacing.sm};
`;

const FeatureIcon = styled.div`
  width: 50px;
  height: 50px;
  background-color: ${props => props.theme.colors.primary.accent};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  flex-shrink: 0;
`;

const FeatureContent = styled.div`
  flex: 1;
`;

const FeatureTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${props => props.theme.colors.primary.dark};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const FeatureDescription = styled.p`
  font-size: 0.9rem;
  color: ${props => props.theme.colors.neutral.gray600};
  line-height: 1.5;
`;

const AboutVisual = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const CompanyImage = styled.div`
  width: 100%;
  max-width: 500px;
  height: 400px;
  background: linear-gradient(
      rgba(30, 58, 138, 0.1), 
      rgba(15, 23, 42, 0.2)
    ),
    url('https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80') center/cover;
  border-radius: 12px;
  
  @media (min-width: 768px) {
    height: 450px;
  }
`;

const LearnMoreButton = styled(Link)`
  background-color: transparent;
  color: ${props => props.theme.colors.primary.blue};
  border: 2px solid ${props => props.theme.colors.primary.blue};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.md};
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  text-align: center;

  &:hover {
    background-color: ${props => props.theme.colors.primary.blue};
    color: ${props => props.theme.colors.neutral.white};
  }
`;

// Component
const AboutPreview: React.FC = () => {
  return (
    <AboutContainer>
      <AboutContent>
        <SectionHeader>
          <SectionTitle>Why Choose PrimeBuild?</SectionTitle>
          <SectionSubtitle>
            With over 15 years of excellence in construction, we bring your vision to life
            with precision, quality, and unmatched expertise.
          </SectionSubtitle>
        </SectionHeader>

        <AboutGrid>
          <AboutText>
            <CompanyName>PrimeBuild Constructions</CompanyName>

            <Description>
              We are a premier construction company dedicated to delivering exceptional
              building solutions across commercial, residential, and infrastructure sectors.
              Our commitment to quality and innovation has made us a trusted name in the industry.
            </Description>

            <Description>
              From concept to completion, we handle every aspect of your project with
              meticulous attention to detail, ensuring timelines are met and expectations
              are exceeded.
            </Description>

            <FeaturesGrid>
              <FeatureItem>
                <FeatureIcon>✓</FeatureIcon>
                <FeatureContent>
                  <FeatureTitle>Quality Assurance</FeatureTitle>
                  <FeatureDescription>
                    Rigorous quality checks at every stage to ensure superior results.
                  </FeatureDescription>
                </FeatureContent>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>⚡</FeatureIcon>
                <FeatureContent>
                  <FeatureTitle>Timely Delivery</FeatureTitle>
                  <FeatureDescription>
                    We respect deadlines and deliver projects on time, every time.
                  </FeatureDescription>
                </FeatureContent>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>🛡️</FeatureIcon>
                <FeatureContent>
                  <FeatureTitle>Safety First</FeatureTitle>
                  <FeatureDescription>
                    Comprehensive safety protocols to protect our team and your investment.
                  </FeatureDescription>
                </FeatureContent>
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>💎</FeatureIcon>
                <FeatureContent>
                  <FeatureTitle>Premium Materials</FeatureTitle>
                  <FeatureDescription>
                    Using only the highest quality materials for lasting durability.
                  </FeatureDescription>
                </FeatureContent>
              </FeatureItem>
            </FeaturesGrid>

            <LearnMoreButton to="/about">
              Explore More
            </LearnMoreButton>
          </AboutText>

          <AboutVisual>
            <CompanyImage />
          </AboutVisual>
        </AboutGrid>
      </AboutContent>
    </AboutContainer>
  );
};

export default AboutPreview;