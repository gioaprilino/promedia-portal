import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { ChevronDown, Home, Building, Users, User, Calendar, BookOpen, Info, Mail } from 'lucide-react';
import theme from '../../styles/theme';

const NavigationContainer = styled.nav`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};

  ${props => props.isMobile && `
    flex-direction: column;
    width: 100%;
    gap: ${theme.spacing[1]};
  `}
`;

const DesktopMenu = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.lg}) {
    gap: ${theme.spacing[2]};
  }
`;

const MobileMenu = styled.ul`
  display: flex;
  flex-direction: column;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: ${theme.spacing[2]};
`;

const MenuItem = styled.li`
  position: relative;

  ${props => props.isMobile && `
    width: 100%;
  `}
`;

const MenuLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  color: ${theme.colors.text.secondary};
  font-weight: ${theme.fontWeights.medium};
  font-size: ${theme.fontSizes.sm};
  text-decoration: none;
  border-radius: ${theme.borderRadius.base};
  transition: ${theme.transitions.base};
  white-space: nowrap;

  &:hover,
  &:focus {
    color: ${theme.colors.primary};
    background-color: ${theme.colors.background.secondary};
    text-decoration: none;
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  ${props => props.isActive && `
    color: ${theme.colors.primary};
    background-color: ${theme.colors.background.secondary};
    font-weight: ${theme.fontWeights.semibold};
  `}

  ${props => props.isMobile && `
    width: 100%;
    padding: ${theme.spacing[3]} ${theme.spacing[4]};
    font-size: ${theme.fontSizes.base};
    border-radius: ${theme.borderRadius.md};
    justify-content: space-between;

    &:hover {
      background-color: ${theme.colors.gray[100]};
    }
  `}
`;

const DropdownToggle = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  color: ${theme.colors.text.secondary};
  font-weight: ${theme.fontWeights.medium};
  font-size: ${theme.fontSizes.sm};
  background: none;
  border: none;
  border-radius: ${theme.borderRadius.base};
  cursor: pointer;
  transition: ${theme.transitions.base};
  white-space: nowrap;

  &:hover,
  &:focus {
    color: ${theme.colors.primary};
    background-color: ${theme.colors.background.secondary};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  ${props => props.isMobile && `
    width: 100%;
    padding: ${theme.spacing[3]} ${theme.spacing[4]};
    font-size: ${theme.fontSizes.base};
    border-radius: ${theme.borderRadius.md};
    justify-content: space-between;

    &:hover {
      background-color: ${theme.colors.gray[100]};
    }
  `}
`;

const DropdownMenu = styled.ul`
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 200px;
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  box-shadow: ${theme.shadows.lg};
  list-style: none;
  margin: ${theme.spacing[1]} 0 0 0;
  padding: ${theme.spacing[2]} 0;
  z-index: ${theme.zIndex.dropdown};
  opacity: ${props => props.isOpen ? 1 : 0};
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
  transform: ${props => props.isOpen ? 'translateY(0)' : 'translateY(-10px)'};
  transition: ${theme.transitions.base};

  ${props => props.isMobile && `
    position: static;
    box-shadow: none;
    border: none;
    background: ${theme.colors.background.secondary};
    margin: ${theme.spacing[2]} 0 0 0;
    padding-left: ${theme.spacing[8]};
    opacity: 1;
    visibility: visible;
    transform: none;
    display: ${props => props.isOpen ? 'flex' : 'none'};
    flex-direction: column;
    gap: ${theme.spacing[1]};
  `}
`;

const DropdownItem = styled.li`
  ${props => props.isMobile && `
    width: 100%;
  `}
`;

const DropdownLink = styled(Link)`
  display: block;
  padding: ${theme.spacing[2]} ${theme.spacing[4]};
  color: ${theme.colors.text.secondary};
  font-size: ${theme.fontSizes.sm};
  text-decoration: none;
  transition: ${theme.transitions.base};

  &:hover,
  &:focus {
    color: ${theme.colors.primary};
    background-color: ${theme.colors.background.secondary};
    text-decoration: none;
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: -2px;
  }

  ${props => props.isMobile && `
    padding: ${theme.spacing[2]} ${theme.spacing[4]};
    font-size: ${theme.fontSizes.sm};
    border-radius: ${theme.borderRadius.base};
  `}
`;

// Navigation data structure
const navigationItems = [
  {
    id: 'beranda',
    label: 'Beranda',
    path: '/',
    icon: Home,
    children: []
  },
  {
    id: 'kampus',
    label: 'Kampus',
    icon: Building,
    children: [
      {
        id: 'pengumuman',
        label: 'Pengumuman Universitas',
        path: '/kategori/kampus/pengumuman'
      },
      {
        id: 'infrastruktur',
        label: 'Infrastruktur Kampus',
        path: '/kategori/kampus/infrastruktur'
      },
      {
        id: 'program-akademik',
        label: 'Program Akademik',
        path: '/kategori/kampus/program-akademik'
      },
      {
        id: 'peringkat',
        label: 'Peringkat dan Prestasi',
        path: '/kategori/kampus/peringkat-prestasi'
      },
      {
        id: 'kehidupan-kampus',
        label: 'Kehidupan Kampus',
        path: '/kategori/kampus/kehidupan-kampus'
      },
      {
        id: 'kerjasama',
        label: 'Kerjasama Internasional',
        path: '/kategori/kampus/kerjasama-internasional'
      }
    ]
  },
  {
    id: 'organisasi',
    label: 'Organisasi',
    icon: Users,
    children: [
      {
        id: 'bem-updates',
        label: 'BEM Updates',
        path: '/kategori/organisasi/bem'
      },
      {
        id: 'ukm-activities',
        label: 'UKM Activities',
        path: '/kategori/organisasi/ukm'
      },
      {
        id: 'elections',
        label: 'Organizational Elections',
        path: '/kategori/organisasi/pemilihan'
      },
      {
        id: 'inter-university',
        label: 'Inter-University Events',
        path: '/kategori/organisasi/event-antarkampus'
      },
      {
        id: 'leadership',
        label: 'Leadership Programs',
        path: '/kategori/organisasi/kepemimpinan'
      },
      {
        id: 'student-government',
        label: 'Student Government News',
        path: '/kategori/organisasi/pemerintahan-mahasiswa'
      }
    ]
  },
  {
    id: 'mahasiswa',
    label: 'Mahasiswa',
    icon: User,
    children: [
      {
        id: 'achievements',
        label: 'Achievements and Awards',
        path: '/kategori/mahasiswa/prestasi'
      },
      {
        id: 'research',
        label: 'Research Projects',
        path: '/kategori/mahasiswa/penelitian'
      },
      {
        id: 'entrepreneurship',
        label: 'Entrepreneurship Stories',
        path: '/kategori/mahasiswa/kewirausahaan'
      },
      {
        id: 'exchange',
        label: 'Exchange Programs',
        path: '/kategori/mahasiswa/program-pertukaran'
      },
      {
        id: 'wellness',
        label: 'Student Wellness',
        path: '/kategori/mahasiswa/kesejahteraan'
      },
      {
        id: 'career',
        label: 'Career Development',
        path: '/kategori/mahasiswa/karir'
      }
    ]
  },
  {
    id: 'event',
    label: 'Event',
    icon: Calendar,
    children: [
      {
        id: 'academic',
        label: 'Academic Events',
        path: '/kategori/event/akademik'
      },
      {
        id: 'cultural',
        label: 'Cultural Events',
        path: '/kategori/event/budaya'
      },
      {
        id: 'sports',
        label: 'Sports Competitions',
        path: '/kategori/event/olahraga'
      },
      {
        id: 'workshops',
        label: 'Workshops and Seminars',
        path: '/kategori/event/workshop'
      },
      {
        id: 'job-fairs',
        label: 'Job Fairs and Career Events',
        path: '/kategori/event/job-fair'
      },
      {
        id: 'social',
        label: 'Social Events',
        path: '/kategori/event/sosial'
      }
    ]
  },
  {
    id: 'opini',
    label: 'Opini',
    icon: BookOpen,
    children: [
      {
        id: 'editorials',
        label: 'Editorials',
        path: '/kategori/opini/editorial'
      },
      {
        id: 'guest',
        label: 'Guest Articles',
        path: '/kategori/opini/artikel-tamu'
      },
      {
        id: 'perspectives',
        label: 'Student Perspectives',
        path: '/kategori/opini/perspektif-mahasiswa'
      },
      {
        id: 'analysis',
        label: 'Analysis Pieces',
        path: '/kategori/opini/analisis'
      },
      {
        id: 'letters',
        label: 'Letters to Editor',
        path: '/kategori/opini/surat-pembaca'
      }
    ]
  },
  {
    id: 'profil',
    label: 'Profil',
    icon: Info,
    children: [
      {
        id: 'tentang',
        label: 'Tentang Kami',
        path: '/tentang'
      },
      {
        id: 'tim-redaksi',
        label: 'Tim Redaksi',
        path: '/tentang/tim-redaksi'
      },
      {
        id: 'karir',
        label: 'Karir',
        path: '/tentang/karir'
      },
      {
        id: 'kontak',
        label: 'Kontak Redaksi',
        path: '/kontak'
      }
    ]
  }
];

const NavigationMenu = ({ isMobile = false, onClose }) => {
  const location = useLocation();
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleDropdown = (itemId) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const closeDropdowns = () => {
    setOpenDropdowns({});
    if (onClose && isMobile) {
      onClose();
    }
  };

  const isPathActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const renderMenuItem = (item) => {
    const hasChildren = item.children && item.children.length > 0;
    const isActive = isPathActive(item.path);
    const isDropdownOpen = openDropdowns[item.id];

    if (hasChildren) {
      return (
        <MenuItem key={item.id} isMobile={isMobile}>
          {isMobile ? (
            <>
              <DropdownToggle
                onClick={() => toggleDropdown(item.id)}
                isMobile={isMobile}
                aria-expanded={isDropdownOpen}
                aria-controls={`dropdown-${item.id}`}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: theme.spacing[2] }}>
                  {item.icon && <item.icon size={16} />}
                  {item.label}
                </span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s ease'
                  }}
                />
              </DropdownToggle>
              <DropdownMenu
                isOpen={isDropdownOpen}
                isMobile={isMobile}
                id={`dropdown-${item.id}`}
              >
                {item.children.map(child => (
                  <DropdownItem key={child.id} isMobile={isMobile}>
                    <DropdownLink
                      to={child.path}
                      onClick={closeDropdowns}
                      isMobile={isMobile}
                    >
                      {child.label}
                    </DropdownLink>
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </>
          ) : (
            <div
              onMouseEnter={() => setOpenDropdowns(prev => ({ ...prev, [item.id]: true }))}
              onMouseLeave={() => setOpenDropdowns(prev => ({ ...prev, [item.id]: false }))}
            >
              <DropdownToggle
                onClick={() => toggleDropdown(item.id)}
                aria-expanded={isDropdownOpen}
                aria-controls={`desktop-dropdown-${item.id}`}
              >
                {item.icon && <item.icon size={16} />}
                {item.label}
                <ChevronDown
                  size={14}
                  style={{
                    transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s ease'
                  }}
                />
              </DropdownToggle>
              <DropdownMenu
                isOpen={isDropdownOpen}
                id={`desktop-dropdown-${item.id}`}
              >
                {item.children.map(child => (
                  <DropdownItem key={child.id}>
                    <DropdownLink to={child.path}>
                      {child.label}
                    </DropdownLink>
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </div>
          )}
        </MenuItem>
      );
    }

    return (
      <MenuItem key={item.id} isMobile={isMobile}>
        <MenuLink
          to={item.path}
          isActive={isActive}
          isMobile={isMobile}
          onClick={closeDropdowns}
        >
          {item.icon && <item.icon size={isMobile ? 18 : 16} />}
          {item.label}
        </MenuLink>
      </MenuItem>
    );
  };

  return (
    <NavigationContainer isMobile={isMobile}>
      {isMobile ? (
        <MobileMenu>
          {navigationItems.map(renderMenuItem)}
        </MobileMenu>
      ) : (
        <DesktopMenu>
          {navigationItems.map(renderMenuItem)}
        </DesktopMenu>
      )}
    </NavigationContainer>
  );
};

export default NavigationMenu;