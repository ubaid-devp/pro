import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { SocialMedia, CompanyInfo } from '../../types';

// Styled Components
const FooterContainer = styled.footer`
  background-color: ${props => props.theme.colors.primary.dark};
  color: ${props => props.theme.colors.neutral.white};
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing.lg} ${props => props.theme.spacing.sm};
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.md};

  @media (min-width: 768px) {
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: ${props => props.theme.spacing.lg};
  }
`;

const BrandSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.xs};
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const LogoIcon = styled.div`
  width: 36px;
  height: 36px;
  background-color: ${props => props.theme.colors.primary.blue};
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 14px;
`;

const LogoText = styled.span`
  font-size: 20px;
  font-weight: bold;
`;

const Tagline = styled.p`
  color: ${props => props.theme.colors.neutral.gray300};
  font-size: 13px;
  line-height: 1.4;
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const SmallTagline = styled.p`
  color: ${props => props.theme.colors.primary.accent};
  font-size: 11px;
  font-weight: 600;
  font-style: italic;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
`;

const SectionTitle = styled.h4`
  color: ${props => props.theme.colors.primary.accent};
  font-size: 15px;
  font-weight: 600;
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const LinkList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.xs};
`;

const LinkItem = styled.li``;

const FooterLink = styled(Link)`
  color: ${props => props.theme.colors.neutral.gray300};
  font-size: 13px;
  transition: color 0.3s ease;
  text-decoration: none;

  &:hover {
    color: ${props => props.theme.colors.primary.accent};
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.xs};
`;

const ContactItem = styled.p`
  color: ${props => props.theme.colors.neutral.gray300};
  font-size: 13px;
  line-height: 1.4;
`;

const BusinessHours = styled.p`
  color: ${props => props.theme.colors.neutral.gray300};
  font-size: 11px;
  font-style: italic;
  margin-top: ${props => props.theme.spacing.xs};
`;

const SocialSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.sm};
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
  flex-wrap: wrap;
`;

const SocialLink = styled.a`
  width: 32px;
  height: 32px;
  background-color: ${props => props.theme.colors.neutral.gray600};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  color: ${props => props.theme.colors.neutral.white};
  font-weight: 600;
  font-size: 12px;

  &:hover {
    background-color: ${props => props.theme.colors.primary.accent};
    transform: translateY(-2px);
  }
`;

const BottomFooter = styled.div`
  border-top: 1px solid ${props => props.theme.colors.neutral.gray600};
  margin-top: ${props => props.theme.spacing.md};
  padding-top: ${props => props.theme.spacing.sm};
`;

const Copyright = styled.div`
  color: ${props => props.theme.colors.neutral.gray300};
  font-size: 11px;
  text-align: center;
`;

// Component
const Footer: React.FC = () => {
  const companyInfo: CompanyInfo = {
    name: 'PrimeBuild Constructions',
    email: 'contact@primebuild.com',
    phone: '+92 XXXX-XXXXXX',
    address: '123 Industrial Zone, Main Highway Road, City Name',
    logo: 'PB'
  };

  const socialMedia: SocialMedia[] = [
    { platform: 'LinkedIn', url: '#', icon: 'in' },
    { platform: 'Twitter', url: '#', icon: '𝕏' },
    { platform: 'YouTube', url: '#', icon: 'YT' },
    { platform: 'Facebook', url: '#', icon: 'fb' },
    { platform: 'Instagram', url: '#', icon: 'ig' }
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Services', href: '/services' },
    { name: 'Our Approach & Recognition', href: '/achievements' },
    { name: 'Contact Us', href: '/contact' }
  ];

  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          {/* Brand Identity Section */}
          <BrandSection>
            <LogoContainer>
              <LogoIcon>PB</LogoIcon>
              <LogoText>PrimeBuild</LogoText>
            </LogoContainer>
            <Tagline>
              Delivering trusted construction solutions with a commitment to quality, safety, and engineering excellence.
            </Tagline>
            <SmallTagline>
              Building trust. Constructing the future.
            </SmallTagline>
          </BrandSection>

          {/* Quick Navigation */}
          <Section>
            <SectionTitle>Quick Links</SectionTitle>
            <LinkList>
              {quickLinks.map((link) => (
                <LinkItem key={link.name}>
                  <FooterLink to={link.href}>
                    {link.name}
                  </FooterLink>
                </LinkItem>
              ))}
            </LinkList>
          </Section>

          {/* Contact Information */}
          <Section>
            <SectionTitle>Contact Info</SectionTitle>
            <ContactInfo>
              <ContactItem>📍 {companyInfo.address}</ContactItem>
              <ContactItem>📞 {companyInfo.phone}</ContactItem>
              <ContactItem>📧 {companyInfo.email}</ContactItem>
              <BusinessHours>Business Hours: Mon–Sat</BusinessHours>
            </ContactInfo>
          </Section>

          {/* Social Links */}
          <SocialSection>
            <SectionTitle>Follow Us</SectionTitle>
            <SocialLinks>
              {socialMedia.map((social) => (
                <SocialLink
                  key={social.platform}
                  href={social.url}
                  aria-label={social.platform}
                  title={social.platform}
                >
                  {social.icon}
                </SocialLink>
              ))}
            </SocialLinks>
          </SocialSection>
        </FooterGrid>

        <BottomFooter>
          <Copyright>
            © {new Date().getFullYear()} PrimeBuild Constructions. All rights reserved.
          </Copyright>
        </BottomFooter>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;