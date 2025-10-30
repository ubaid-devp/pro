import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

// Styled Components
const AboutPageContainer = styled.div`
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

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  line-height: 1.7;
  color: ${props => props.theme.colors.neutral.gray600};
`;

const CompanyStoryImage = styled.div`
  width: 100%;
  height: 400px;
  background: linear-gradient(
      rgba(30, 58, 138, 0.1), 
      rgba(15, 23, 42, 0.2)
    ),
    url('https://images.unsplash.com/photo-1512531123205-560f5974e686?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=500') center/cover;
  border-radius: 12px;
  
  @media (min-width: 768px) {
    height: 450px;
  }
`;

const MissionVisionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.lg};

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const MissionVisionCard = styled.div`
  background-color: ${props => props.theme.colors.neutral.gray100};
  padding: ${props => props.theme.spacing.lg};
  border-radius: 12px;
  border-left: 4px solid ${props => props.theme.colors.primary.accent};
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${props => props.theme.colors.primary.dark};
  margin-bottom: ${props => props.theme.spacing.md};
`;

const CardContent = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${props => props.theme.colors.neutral.gray600};
`;

const ValuesGrid = styled.div`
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

const ValueCard = styled.div`
  background-color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.lg};
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border: 1px solid ${props => props.theme.colors.neutral.gray300};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }
`;

const ValueIcon = styled.div`
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.blue} 0%, ${props => props.theme.colors.primary.dark} 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${props => props.theme.spacing.md};
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
`;

const ValueTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${props => props.theme.colors.primary.dark};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const ValueDescription = styled.p`
  font-size: 0.95rem;
  color: ${props => props.theme.colors.neutral.gray600};
  line-height: 1.5;
`;

const StatsSection = styled.section`
  background-color: ${props => props.theme.colors.primary.dark};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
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

const CTAButton = styled(Link)`
  background-color: ${props => props.theme.colors.primary.accent};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.xl};
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.theme.colors.primary.accent};
  margin: ${props => props.theme.spacing.lg} auto 0;
  display: block;
  text-decoration: none;
  text-align: center;
  max-width: 250px;

  &:hover {
    background-color: transparent;
    color: ${props => props.theme.colors.primary.accent};
    transform: translateY(-2px);
  }
`;

// Component
const About: React.FC = () => {
  return (
    <AboutPageContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>About PrimeBuild</HeroTitle>
          <HeroSubtitle>
            Building excellence since 2008. Discover our story, values, and commitment
            to transforming the construction industry with innovation and integrity.
          </HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <MainContent>
        {/* Company Story Section */}
        <Section>
          <ContentGrid>
            <TextContent>
              <SectionTitle>Our Story</SectionTitle>
              <Paragraph>
                Founded in 2008, PrimeBuild Constructions began as a small local contractor
                with a big vision: to redefine construction excellence in Pakistan. What started
                as a humble team of dedicated professionals has grown into one of the region's
                most trusted construction companies.
              </Paragraph>
              <Paragraph>
                Over the past 15+ years, we've successfully completed over 250 projects
                ranging from commercial complexes and residential towers to critical
                infrastructure development. Our journey is marked by relentless pursuit
                of quality, innovation, and client satisfaction.
              </Paragraph>
              <Paragraph>
                Today, we stand as a symbol of reliability and excellence in the
                construction industry, constantly evolving with new technologies while
                maintaining our core values of integrity and quality workmanship.
              </Paragraph>
            </TextContent>
            <CompanyStoryImage />
          </ContentGrid>
        </Section>

        {/* Mission & Vision Section */}
        <Section>
          <SectionTitle>Our Mission & Vision</SectionTitle>
          <MissionVisionGrid>
            <MissionVisionCard>
              <CardTitle>Our Mission</CardTitle>
              <CardContent>
                To deliver exceptional construction solutions that exceed client expectations
                through innovative design, quality craftsmanship, and sustainable practices.
                We are committed to building spaces that inspire, function flawlessly, and
                stand the test of time while maintaining the highest standards of safety and integrity.
              </CardContent>
            </MissionVisionCard>
            <MissionVisionCard>
              <CardTitle>Our Vision</CardTitle>
              <CardContent>
                To be Pakistan's most trusted and innovative construction partner, recognized
                for transforming skylines and communities through excellence in construction.
                We envision a future where every PrimeBuild project becomes a landmark of
                quality, sustainability, and architectural brilliance.
              </CardContent>
            </MissionVisionCard>
          </MissionVisionGrid>
        </Section>

        {/* Core Values Section */}
        <Section>
          <SectionTitle>Our Core Values</SectionTitle>
          <ValuesGrid>
            <ValueCard>
              <ValueIcon>✓</ValueIcon>
              <ValueTitle>Quality Excellence</ValueTitle>
              <ValueDescription>
                Uncompromising commitment to quality in every project, using premium materials
                and adhering to international construction standards.
              </ValueDescription>
            </ValueCard>
            <ValueCard>
              <ValueIcon>🤝</ValueIcon>
              <ValueTitle>Integrity</ValueTitle>
              <ValueDescription>
                Honest, transparent dealings with clients, partners, and team members.
                We do what we say and deliver on our promises.
              </ValueDescription>
            </ValueCard>
            <ValueCard>
              <ValueIcon>⚡</ValueIcon>
              <ValueTitle>Innovation</ValueTitle>
              <ValueDescription>
                Embracing new technologies and construction methods to deliver efficient,
                sustainable, and cutting-edge solutions.
              </ValueDescription>
            </ValueCard>
            <ValueCard>
              <ValueIcon>🛡️</ValueIcon>
              <ValueTitle>Safety First</ValueTitle>
              <ValueDescription>
                Prioritizing the safety and well-being of our team, clients, and communities
                in every aspect of our operations.
              </ValueDescription>
            </ValueCard>
          </ValuesGrid>
        </Section>
      </MainContent>

      {/* Statistics Section */}
      <StatsSection>
        <SectionTitle style={{ color: 'white', marginBottom: '3rem' }}>
          Our Journey in Numbers
        </SectionTitle>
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

      <MainContent>
        {/* CTA Section */}
        <Section style={{ textAlign: 'center' }}>
          <SectionTitle>Ready to Build With Us?</SectionTitle>
          <Paragraph style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
            Partner with PrimeBuild for your next construction project and experience
            the difference that quality, integrity, and expertise make.
          </Paragraph>
          <CTAButton to="/contact">
            Start Your Project Today
          </CTAButton>
        </Section>
      </MainContent>
    </AboutPageContainer>
  );
};

export default About;