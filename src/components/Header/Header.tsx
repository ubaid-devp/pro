import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { NavItem } from '../../types/index';

// Styled components
const HeaderContainer = styled.header`
  background-color: ${props => props.theme.colors.neutral.white};
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.sm};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background-color: ${props => props.theme.colors.primary.blue};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
`;

const LogoText = styled.span`
  font-size: 24px;
  font-weight: bold;
  color: ${props => props.theme.colors.primary.dark};
`;

const Nav = styled.nav`
  display: none;
  
  @media (min-width: 768px) {
    display: flex;
    gap: ${props => props.theme.spacing.lg};
  }
`;

const NavLink = styled(Link)<{ $current: boolean }>`
  color: ${props => props.$current ? 
    props.theme.colors.primary.blue : 
    props.theme.colors.neutral.gray600};
  font-weight: 500;
  transition: color 0.3s ease;
  border-bottom: ${props => props.$current ? 
    `2px solid ${props.theme.colors.primary.blue}` : 
    'none'};
  padding-bottom: 4px;
  text-decoration: none;

  &:hover {
    color: ${props => props.theme.colors.primary.blue};
  }
`;

const MobileMenuButton = styled.button`
  display: block;
  padding: 8px;
  border-radius: 6px;
  color: ${props => props.theme.colors.neutral.gray600};
  
  @media (min-width: 768px) {
    display: none;
  }

  &:hover {
    background-color: ${props => props.theme.colors.neutral.gray100};
    color: ${props => props.theme.colors.primary.blue};
  }
`;

const MobileMenu = styled.div`
  display: block;
  border-top: 1px solid ${props => props.theme.colors.neutral.gray300};
  padding-top: ${props => props.theme.spacing.md};
  padding-bottom: ${props => props.theme.spacing.sm};
  
  @media (min-width: 768px) {
    display: none;
  }
`;

const MobileNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.sm};
`;

const MobileNavLink = styled(Link)<{ $current: boolean }>`
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
  background-color: ${props => props.$current ? 
    props.theme.colors.primary.blue : 
    'transparent'};
  color: ${props => props.$current ? 
    'white' : 
    props.theme.colors.neutral.gray600};
  text-decoration: none;

  &:hover {
    background-color: ${props => props.$current ? 
      props.theme.colors.primary.blue : 
      props.theme.colors.neutral.gray100};
    color: ${props => props.$current ? 
      'white' : 
      props.theme.colors.primary.blue};
  }
`;

// Component
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation: NavItem[] = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'About Us', href: '/about', current: location.pathname === '/about' },
    { name: 'Services', href: '/services', current: location.pathname === '/services' },
    { name: 'Achievements', href: '/achievements', current: location.pathname === '/achievements' },
    { name: 'Contact Us', href: '/contact', current: location.pathname === '/contact' },
  ];

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo>
          <LogoIcon>PB</LogoIcon>
          <LogoText>PrimeBuild</LogoText>
        </Logo>

        <Nav>
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              $current={item.current}
            >
              {item.name}
            </NavLink>
          ))}
        </Nav>

        <MobileMenuButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </MobileMenuButton>
      </HeaderContent>

      {isMenuOpen && (
        <MobileMenu>
          <HeaderContent>
            <MobileNav>
              {navigation.map((item) => (
                <MobileNavLink
                  key={item.name}
                  to={item.href}
                  $current={item.current}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </MobileNavLink>
              ))}
            </MobileNav>
          </HeaderContent>
        </MobileMenu>
      )}
    </HeaderContainer>
  );
};

export default Header;