import React from 'react';
import styled from 'styled-components';
import Hero from '../../components/sections/Hero/Hero';
import AboutPreview from '../../components/sections/AboutPreview/AboutPreview';
import ServicesOverview from '../../components/sections/ServicesOverview/ServicesOverview';
import FeaturedProjects from '../../components/sections/FeaturedProjects/FeaturedProjects';
import CallToAction from '../../components/sections/CallToAction/CallToAction';
import { useStrapiData } from '../../hooks/useStrapiData';

const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const LoadingSection = styled.section`
  padding: 4rem 1rem;
  text-align: center;
  background-color: ${props => props.theme.colors.neutral.gray100};
`;

const ErrorSection = styled.section`
  padding: 4rem 1rem;
  text-align: center;
  background-color: #fef2f2;
  color: #dc2626;
`;

const Home: React.FC = () => {
  const { loading, error } = useStrapiData();

  if (loading) {
    return (
      <HomeContainer>
        <Hero />
        <LoadingSection>
          <h2>Loading PrimeBuild Content...</h2>
          <p>Please wait while we load the latest data.</p>
        </LoadingSection>
      </HomeContainer>
    );
  }

  if (error) {
    return (
      <HomeContainer>
        <Hero />
        <ErrorSection>
          <h2>Unable to Load Content</h2>
          <p>{error}</p>
          <p>Please check your connection and try again.</p>
        </ErrorSection>
      </HomeContainer>
    );
  }

  return (
    <HomeContainer>
      <Hero />
      <AboutPreview />
      <ServicesOverview />
      <FeaturedProjects />
      <CallToAction />
    </HomeContainer>
  );
};

export default Home;