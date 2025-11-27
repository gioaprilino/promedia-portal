import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { Menu, X, Search, ChevronDown } from 'lucide-react';
import NavigationMenu from '../Navigation/NavigationMenu';
import SearchBar from '../Search/SearchBar';
import theme from '../../styles/theme';

const HeaderContainer = styled.header`
  background: ${theme.colors.white};
  border-bottom: 1px solid ${theme.colors.border.primary};
  position: sticky;
  top: 0;
  z-index: ${theme.zIndex.sticky};
  transition: ${theme.transitions.base};
  box-shadow: ${theme.shadows.sm};

  @media (max-width: ${theme.breakpoints.md}) {
    position: ${props => props.scrolled ? 'sticky' : 'relative'};
  }
`;

const HeaderWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing[4]};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing[4]};

  @media (min-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing[4]} ${theme.spacing[8]};
  }
`;

const BrandSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[4]};
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  text-decoration: none;
  color: ${theme.colors.text.primary};
  transition: ${theme.transitions.base};

  &:hover {
    transform: translateY(-2px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
    border-radius: ${theme.borderRadius.base};
  }
`;

const LogoImage = styled.div`
  width: 48px;
  height: 48px;
  background: ${theme.brand.accentGradient};
  border-radius: ${theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.white};
  font-size: ${theme.fontSizes.lg};
  letter-spacing: -0.025em;

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 40px;
    height: 40px;
    font-size: ${theme.fontSizes.base};
  }
`;

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[1]};

  @media (max-width: ${theme.breakpoints.sm}) {
    display: ${props => props.isMobile ? 'none' : 'flex'};
  }
`;

const BrandName = styled.h1`
  font-size: ${theme.fontSizes.xl};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.primary};
  line-height: ${theme.lineHeights.tight};
  margin: 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.lg};
  }
`;

const BrandTagline = styled.p`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};
  line-height: ${theme.lineHeights.tight};
  margin: 0;
  font-weight: ${theme.fontWeights.medium};

  @media (max-width: ${theme.breakpoints.sm}) {
    display: none;
  }
`;

const NavigationSection = styled.nav`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[6]};

  @media (max-width: ${theme.breakpoints.lg}) {
    gap: ${theme.spacing[4]};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${theme.colors.text.primary};
  padding: ${theme.spacing[2]};
  border-radius: ${theme.borderRadius.base};
  transition: ${theme.transitions.base};
  cursor: pointer;

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const SearchToggleButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${theme.colors.text.primary};
  padding: ${theme.spacing[2]};
  border-radius: ${theme.borderRadius.base};
  transition: ${theme.transitions.base};
  cursor: pointer;

  &:hover {
    background-color: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: ${theme.colors.white};
  z-index: ${theme.zIndex.modal};
  transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  transition: ${theme.transitions.slow};
  overflow-y: auto;
`;

const MobileMenuHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing[4]};
  border-bottom: 1px solid ${theme.colors.border.primary};
`;

const MobileMenuContent = styled.div`
  padding: ${theme.spacing[4]};
`;

const SearchOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.8);
  z-index: ${theme.zIndex.overlay};
  display: ${props => props.isOpen ? 'block' : 'none'};
  animation: ${props => props.isOpen ? 'fadeIn 0.3s ease-out' : 'none'};
`;

const SearchContainer = styled.div`
  position: fixed;
  top: ${theme.spacing[16]};
  left: 50%;
  transform: translateX(-50%) ${props => props.isOpen ? 'translateY(0)' : 'translateY(-100%)'};
  width: 90%;
  max-width: 600px;
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.xl};
  z-index: ${theme.zIndex.modal};
  transition: ${theme.transitions.slow};
  animation: ${props => props.isOpen ? 'slideInDown 0.3s ease-out' : 'none'};

  @media (max-width: ${theme.breakpoints.sm}) {
    top: ${theme.spacing[12]};
    width: 95%;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.lg}) {
    display: none;
  }
`;

const SocialLink = styled.a`
  color: ${theme.colors.text.tertiary};
  transition: ${theme.transitions.base};
  padding: ${theme.spacing[2]};
  border-radius: ${theme.borderRadius.base};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${theme.colors.primary};
    background-color: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleSearchToggle = () => {
    setSearchOpen(!searchOpen);
  };

  const handleSearchClose = () => {
    setSearchOpen(false);
  };

  return (
    <>
      <HeaderContainer scrolled={scrolled}>
        <HeaderWrapper>
          <BrandSection>
            <Logo to="/" aria-label="Progressive Media - Beranda">
              <LogoImage>
                PM
              </LogoImage>
              <BrandText isMobile={mobileMenuOpen}>
                <BrandName>Progressive Media</BrandName>
                <BrandTagline>Progressive dan Penuh Fakta</BrandTagline>
              </BrandText>
            </Logo>
          </BrandSection>

          <NavigationSection>
            <NavigationMenu />
          </NavigationSection>

          <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing[3] }}>
            <SearchToggleButton
              onClick={handleSearchToggle}
              aria-label="Buka pencarian"
              aria-expanded={searchOpen}
            >
              <Search size={20} />
            </SearchToggleButton>

            <SocialLinks>
              <SocialLink
                href="https://facebook.com/promedia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Progressive Media di Facebook"
              >
                <span>📘</span>
              </SocialLink>
              <SocialLink
                href="https://twitter.com/promedia_id"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Progressive Media di Twitter"
              >
                <span>🐦</span>
              </SocialLink>
              <SocialLink
                href="https://instagram.com/promedia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Progressive Media di Instagram"
              >
                <span>📷</span>
              </SocialLink>
              <SocialLink
                href="https://youtube.com/promedia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Progressive Media di YouTube"
              >
                <span>📺</span>
              </SocialLink>
            </SocialLinks>

            <MobileMenuButton
              onClick={handleMobileMenuToggle}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </MobileMenuButton>
          </div>
        </HeaderWrapper>
      </HeaderContainer>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-menu-title"
      >
        <MobileMenuHeader>
          <BrandName id="mobile-menu-title">Progressive Media</BrandName>
          <MobileMenuButton
            onClick={handleMobileMenuToggle}
            aria-label="Tutup menu"
          >
            <X size={24} />
          </MobileMenuButton>
        </MobileMenuHeader>
        <MobileMenuContent>
          <NavigationMenu isMobile={true} onClose={handleMobileMenuToggle} />
        </MobileMenuContent>
      </MobileMenu>

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={searchOpen}
        onClick={handleSearchClose}
        aria-hidden={!searchOpen}
      />

      {/* Search Container */}
      <SearchContainer isOpen={searchOpen} role="search">
        <SearchBar
          onClose={handleSearchClose}
          autoFocus={true}
        />
      </SearchContainer>
    </>
  );
};

export default Header;