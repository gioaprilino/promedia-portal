import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Whatsapp,
  Mail,
  Link2,
  Share2,
  CheckCircle
} from 'lucide-react';
import theme from '../../styles/theme';

const SocialShareContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
  padding: ${theme.spacing[4]};
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  border: 1px solid ${theme.colors.border.primary};
`;

const ShareTitle = styled.h3`
  font-size: ${theme.fontSizes.lg};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.text.primary};
  margin: 0 0 ${theme.spacing[3]} 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.base};
  }
`;

const ShareButtons = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: ${theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, 1fr);
    gap: ${theme.spacing[2]};
  }
`;

const ShareButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  background: ${props => theme.colors[props.platform] || theme.colors.background.secondary]};
  color: ${props => props.platform === 'whatsapp' || props.platform === 'linkedin' ? theme.colors.white : theme.colors.white};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  cursor: pointer;
  transition: ${theme.transitions.base};
  text-decoration: none;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
    filter: brightness(1.1);
  }

  &:focus {
    outline: 2px solid ${props => theme.colors[props.platform] || theme.colors.primary};
    outline-offset: 2px;
  }

  &:disabled {
    background: ${theme.colors.gray[400]};
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    font-size: ${theme.fontSizes.xs};
  }
`;

const CopyButton = styled(ShareButton)`
  background: ${theme.colors.gray[700]};

  &:hover {
    background: ${theme.colors.gray[800]};
  }
`;

const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  background: ${theme.colors.success};
  color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs];
  }
`;

const SocialShare = ({ url, title, description }) => {
  const [copied, setCopied] = useState(false);
  const [sharedPlatform, setSharedPlatform] = useState(null);

  const shareUrl = url || window.location.href;
  const shareTitle = title || 'Progressive Media - Portal Berita Pendidikan Indonesia';
  const shareDescription = description || 'Progressive dan Penuh Fakta - Portal berita kampus dan pendidikan Indonesia';

  const socialPlatforms = [
    {
      name: 'facebook',
      icon: Facebook,
      label: 'Facebook',
      color: '#1877f2',
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')
    },
    {
      name: 'twitter',
      icon: Twitter,
      label: 'Twitter',
      color: '#1da1f2',
      action: () => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`, '_blank')
    },
    {
      name: 'linkedin',
      icon: Linkedin,
      label: 'LinkedIn',
      color: '#0077b5',
      action: () => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank')
    },
    {
      name: 'whatsapp',
      icon: Whatsapp,
      label: 'WhatsApp',
      color: '#25d366',
      action: () => window.open(`https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`, '_blank')
    },
    {
      name: 'email',
      icon: Mail,
      label: 'Email',
      color: '#ea4335',
      action: () => window.open(`mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`${shareDescription}\n\n${shareUrl}`)}`, '_blank')
    }
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setSharedPlatform('copy');

      setTimeout(() => {
        setCopied(false);
        setSharedPlatform(null);
      }, 3000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleNativeShare = async (platform) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: shareDescription,
          url: shareUrl
        });
      } else {
        // Fallback to platform-specific sharing
        const platformConfig = socialPlatforms.find(p => p.name === platform);
        if (platformConfig) {
          platformConfig.action();
          setSharedPlatform(platform);
          setTimeout(() => setSharedPlatform(null), 3000);
        }
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <SocialShareContainer aria-labelledby="share-title">
      <ShareTitle id="share-title">
        <Share2 size={20} style={{ marginRight: theme.spacing[2] }} />
        Bagikan Artikel
      </ShareTitle>

      {sharedPlatform && (
        <SuccessMessage role="status" aria-live="polite">
          <CheckCircle size={16} />
          Berhasil dibagikan ke {sharedPlatform === 'copy' ? 'papan klip' : sharedPlatform}!
        </SuccessMessage>
      )}

      <ShareButtons role="group" aria-label="Bagikan ke media sosial">
        {socialPlatforms.map((platform) => (
          <ShareButton
            key={platform.name}
            platform={platform.name}
            onClick={() => handleNativeShare(platform.name)}
            aria-label={`Bagikan ke ${platform.label}`}
            title={`Bagikan ke ${platform.label}`}
          >
            <platform.icon size={18} />
            <span>{platform.label}</span>
          </ShareButton>
        ))}

        <CopyButton
          onClick={handleCopyLink}
          disabled={copied}
          aria-label={copied ? 'Link berhasil disalin' : 'Salin link'}
        >
          <Link2 size={18} />
          <span>{copied ? 'Disalin!' : 'Salin Link'}</span>
        </CopyButton>
      </ShareButtons>
    </SocialShareContainer>
  );
};

export default SocialShare;