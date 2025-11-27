import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Send,
  ExternalLink,
  Heart
} from 'lucide-react';
import theme from '../../styles/theme';

const FooterContainer = styled.footer`
  background: ${theme.colors.gray[900]};
  color: ${theme.colors.text.inverse};
  border-top: 4px solid ${theme.colors.primary};
`;

const FooterTop = styled.div`
  background: ${theme.colors.gray[800]};
  padding: ${theme.spacing[12]} 0;

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing[8]} 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[6]} 0;
  }
`;

const FooterWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing[4]};
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 2fr;
  gap: ${theme.spacing[8]};

  @media (max-width: ${theme.breakpoints.xl}) {
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1fr;
    gap: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing[8]};
    padding: 0 ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[6]};
    padding: 0 ${theme.spacing[4]};
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[4]};

  ${props => props.fullWidth && `
    grid-column: 1 / -1;

    @media (max-width: ${theme.breakpoints.lg}) {
      grid-column: 1 / span 2;
    }

    @media (max-width: ${theme.breakpoints.md}) {
      grid-column: 1 / span 1;
    }
  `}
`;

const BrandSection = styled(FooterSection)`
  gap: ${theme.spacing[6]};
`;

const FooterBrand = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  text-decoration: none;
  color: ${theme.colors.white};
  margin-bottom: ${theme.spacing[2]};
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

const FooterLogo = styled.div`
  width: 56px;
  height: 56px;
  background: ${theme.brand.accentGradient};
  border-radius: ${theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.white};
  font-size: ${theme.fontSizes.xl};
  letter-spacing: -0.025em;

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 48px;
    height: 48px;
    font-size: ${theme.fontSizes.lg};
  }
`;

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[1]};
`;

const FooterBrandName = styled.h3`
  font-size: ${theme.fontSizes['2xl']};
  font-weight: ${theme.fontWeights.bold};
  line-height: ${theme.lineHeights.tight};
  margin: 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xl};
  }
`;

const FooterBrandTagline = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[400]};
  line-height: ${theme.lineHeights.tight};
  margin: 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

const FooterDescription = styled.p`
  font-size: ${theme.fontSizes.sm};
  line-height: ${theme.lineHeights.relaxed};
  color: ${theme.colors.gray[300]};
  margin: 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

const SectionTitle = styled.h4`
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.white};
  margin-bottom: ${theme.spacing[4]};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -${theme.spacing[2]};
    left: 0;
    width: 32px;
    height: 2px;
    background: ${theme.colors.primary};
    border-radius: ${theme.borderRadius.full};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.base};
    margin-bottom: ${theme.spacing[3]};
  }
`;

const FooterNav = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
`;

const FooterNavItem = styled.li`
  font-size: ${theme.fontSizes.sm};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

const FooterLink = styled(Link)`
  color: ${theme.colors.gray[300]};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  transition: ${theme.transitions.base};
  padding: ${theme.spacing[1]} 0;

  &:hover {
    color: ${theme.colors.primary};
    transform: translateX(4px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
    border-radius: ${theme.borderRadius.base};
  }
`;

const FooterExternalLink = styled.a`
  color: ${theme.colors.gray[300]};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  transition: ${theme.transitions.base};
  padding: ${theme.spacing[1]} 0;

  &:hover {
    color: ${theme.colors.primary};
    transform: translateX(4px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
    border-radius: ${theme.borderRadius.base};
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${theme.spacing[3]};
  color: ${theme.colors.gray[300]};
  font-size: ${theme.fontSizes.sm};
  line-height: ${theme.lineHeights.relaxed};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs];
  }
`;

const ContactIcon = styled.div`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: ${theme.colors.primary};
  margin-top: 2px;
`;

const NewsletterForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
`;

const FormRow = styled.div`
  display: flex;
  gap: ${theme.spacing[2]};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

const EmailInput = styled.input`
  flex: 1;
  padding: ${theme.spacing[3]};
  background: ${theme.colors.gray[700]};
  border: 1px solid ${theme.colors.gray[600]};
  border-radius: ${theme.borderRadius.md};
  color: ${theme.colors.white};
  font-size: ${theme.fontSizes.sm};
  transition: ${theme.transitions.base};

  &::placeholder {
    color: ${theme.colors.gray[400]};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }

  &:invalid {
    border-color: ${theme.colors.error};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    font-size: ${theme.fontSizes.xs};
  }
`;

const CategorySelect = styled.select`
  padding: ${theme.spacing[3]};
  background: ${theme.colors.gray[700]};
  border: 1px solid ${theme.colors.gray[600]};
  border-radius: ${theme.borderRadius.md};
  color: ${theme.colors.white};
  font-size: ${theme.fontSizes.sm};
  transition: ${theme.transitions.base};
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }

  option {
    background: ${theme.colors.gray[800]};
    color: ${theme.colors.white};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    font-size: ${theme.fontSizes.xs};
  }
`;

const SubmitButton = styled.button`
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  cursor: pointer;
  transition: ${theme.transitions.base};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing[2]};
  white-space: nowrap;

  &:hover {
    background: ${theme.colors.primaryDark};
    transform: translateY(-1px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.white};
    outline-offset: 2px;
  }

  &:disabled {
    background: ${theme.colors.gray[600]};
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    font-size: ${theme.fontSizes.xs};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  margin-top: ${theme.spacing[4]};
`;

const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  background: ${theme.colors.gray[700]};
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.gray[300]};
  transition: ${theme.transitions.base};
  border: 1px solid ${theme.colors.gray[600]};

  &:hover {
    background: ${theme.colors.primary};
    color: ${theme.colors.white};
    transform: translateY(-2px);
    border-color: ${theme.colors.primary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 36px;
    height: 36px;
  }
`;

const FooterBottom = styled.div`
  background: ${theme.colors.black};
  padding: ${theme.spacing[6]} 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[4]} 0;
  }
`;

const BottomWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing[4]};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.md}) {
    flex-direction: column;
    text-align: center;
    gap: ${theme.spacing[3]};
  }
`;

const Copyright = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[400]};
  margin: 0;
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

const LegalLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-wrap: wrap;
    justify-content: center;
    gap: ${theme.spacing[3]};
  }
`;

const LegalLink = styled(Link)`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.gray[400]};
  text-decoration: none;
  transition: ${theme.transitions.base};

  &:hover {
    color: ${theme.colors.primary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
    border-radius: ${theme.borderRadius.base};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

const Footer = () => {
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('all');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      setMessage('Terima kasih telah berlangganan newsletter kami!');
      setEmail('');
      setCategory('all');

      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessage('Maaf, terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = [
    { value: 'all', label: 'Semua Kategori' },
    { value: 'kampus', label: 'Berita Kampus' },
    { value: 'organisasi', label: 'Organisasi' },
    { value: 'mahasiswa', label: 'Mahasiswa' },
    { value: 'event', label: 'Event' },
    { value: 'opini', label: 'Opini' },
    { value: 'beasiswa', label: 'Beasiswa' }
  ];

  const quickLinks = [
    { label: 'Tentang Kami', path: '/tentang' },
    { label: 'Tim Redaksi', path: '/tentang/tim-redaksi' },
    { label: 'Karir', path: '/tentang/karir' },
    { label: 'Kontak Redaksi', path: '/kontak' },
    { label: 'Pedoman Media Siber', path: '/pedoman-media-siber' },
    { label: 'Kebijakan Privasi', path: '/kebijakan-privasi' }
  ];

  const campusLinks = [
    { label: 'Pengumuman Universitas', path: '/kategori/kampus/pengumuman' },
    { label: 'Program Akademik', path: '/kategori/kampus/program-akademik' },
    { label: 'Peringkat Kampus', path: '/kategori/kampus/peringkat' },
    { label: 'Beasiswa', path: '/kategori/mahasiswa/beasiswa' },
    { label: 'Tips Karir', path: '/kategori/mahasiswa/karir' },
    { label: 'Event Mahasiswa', path: '/kategori/event/mahasiswa' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: 'https://facebook.com/promedia' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/promedia_id' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/promedia' },
    { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/promedia' }
  ];

  return (
    <FooterContainer role="contentinfo">
      <FooterTop>
        <FooterWrapper>
          <BrandSection>
            <FooterBrand to="/" aria-label="Progressive Media">
              <FooterLogo>
                PM
              </FooterLogo>
              <BrandText>
                <FooterBrandName>Progressive Media</FooterBrandName>
                <FooterBrandTagline>Progressive dan Penuh Fakta</FooterBrandTagline>
              </BrandText>
            </FooterBrand>

            <FooterDescription>
              Portal berita pendidikan Indonesia yang menyajikan informasi terkini seputar kehidupan kampus, organisasi mahasiswa, dan isu pendidikan terkini dengan sudut pandang yang progressive dan berbasis fakta.
            </FooterDescription>

            <SocialLinks role="region" aria-label="Media Sosial">
              {socialLinks.map((social) => (
                <SocialLink
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Progressive Media di ${social.name}`}
                >
                  <social.icon size={20} />
                </SocialLink>
              ))}
            </SocialLinks>
          </BrandSection>

          <FooterSection>
            <SectionTitle>Menu Cepat</SectionTitle>
            <FooterNav role="navigation" aria-label="Menu Cepat">
              {quickLinks.map((link) => (
                <FooterNavItem key={link.path}>
                  <FooterLink to={link.path}>
                    <ChevronRight size={16} />
                    {link.label}
                  </FooterLink>
                </FooterNavItem>
              ))}
            </FooterNav>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Kategori Populer</SectionTitle>
            <FooterNav role="navigation" aria-label="Kategori Populer">
              {campusLinks.map((link) => (
                <FooterNavItem key={link.path}>
                  <FooterLink to={link.path}>
                    <ChevronRight size={16} />
                    {link.label}
                  </FooterLink>
                </FooterNavItem>
              ))}
            </FooterNav>
          </FooterSection>

          <FooterSection>
            <SectionTitle>Kontak Kami</SectionTitle>
            <div role="region" aria-label="Informasi Kontak">
              <ContactItem>
                <ContactIcon>
                  <Mail size={20} />
                </ContactIcon>
                <div>
                  <strong>Email:</strong><br />
                  redaksi@promedia.id<br />
                  info@promedia.id
                </div>
              </ContactItem>
              <ContactItem>
                <ContactIcon>
                  <Phone size={20} />
                </ContactIcon>
                <div>
                  <strong>Telepon:</strong><br />
                  +62 21 1234 5678
                </div>
              </ContactItem>
              <ContactItem>
                <ContactIcon>
                  <MapPin size={20} />
                </ContactIcon>
                <div>
                  <strong>Alamat:</strong><br />
                  Jl. Pendidikan No. 123<br />
                  Jakarta Selatan, DKI Jakarta<br />
                  Indonesia 12345
                </div>
              </ContactItem>
            </div>
          </FooterSection>

          <FooterSection fullWidth>
            <SectionTitle>Newsletter Progressive Media</SectionTitle>
            <FooterDescription>
              Dapatkan berita terkini seputar pendidikan Indonesia langsung di inbox Anda. Pilih kategori yang diminati dan dapatkan update mingguan dari kami.
            </FooterDescription>
            <NewsletterForm onSubmit={handleSubmit} role="form" aria-label="Form Newsletter">
              <FormRow>
                <EmailInput
                  type="email"
                  placeholder="Email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-label="Email untuk newsletter"
                  aria-describedby="newsletter-message"
                />
                <CategorySelect
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label="Pilih kategori newsletter"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </CategorySelect>
              </FormRow>
              <SubmitButton
                type="submit"
                disabled={isSubmitting || !email}
                aria-label="Berlangganan newsletter"
              >
                <Send size={16} />
                {isSubmitting ? 'Mendaftar...' : 'Berlangganan'}
              </SubmitButton>
            </NewsletterForm>
            {message && (
              <div id="newsletter-message" role="status" aria-live="polite">
                <FooterDescription style={{ color: message.includes('Terima kasih') ? theme.colors.success : theme.colors.error }}>
                  {message}
                </FooterDescription>
              </div>
            )}
          </FooterSection>
        </FooterWrapper>
      </FooterTop>

      <FooterBottom>
        <BottomWrapper>
          <Copyright>
            © 2024 Progressive Media. Dibuat dengan{' '}
            <Heart
              size={14}
              fill="currentColor"
              style={{ color: theme.colors.error, verticalAlign: 'middle' }}
            />{' '}
            untuk pendidikan Indonesia.
          </Copyright>
          <LegalLinks>
            <LegalLink to="/pedoman-media-siber">Pedoman Media Siber</LegalLink>
            <LegalLink to="/kebijakan-privasi">Kebijakan Privasi</LegalLink>
            <LegalLink to="/syarat-dan-ketentuan">Syarat & Ketentuan</LegalLink>
            <LegalLink to="/disclaimer">Disclaimer</LegalLink>
            <LegalLink to="/sitemap">Sitemap</LegalLink>
          </LegalLinks>
        </BottomWrapper>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;