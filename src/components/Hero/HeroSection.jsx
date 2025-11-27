import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Calendar, Clock, User, ArrowRight, Play, TrendingUp } from 'lucide-react';
import theme from '../../styles/theme';

const HeroContainer = styled.section`
  background: linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryLight} 100%);
  color: ${theme.colors.white};
  padding: ${theme.spacing[8]} 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.05"><circle cx="30" cy="30" r="4"/></g></svg>') repeat;
    opacity: 0.3;
    pointer-events: none;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[6]} 0;
  }
`;

const HeroWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing[4]};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing[8]};
  align-items: center;
  position: relative;
  z-index: 1;

  @media (max-width: ${theme.breakpoints.lg}) {
    gap: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: 0 ${theme.spacing[4]};
    gap: ${theme.spacing[4]};
  }
`;

const FeaturedArticle = styled.div`
  position: relative;
`;

const FeaturedBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  background: rgba(255, 255, 255, 0.2);
  color: ${theme.colors.white};
  padding: ${theme.spacing[1]} ${theme.spacing[3]};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.semibold};
  text-transform: uppercase;
  letter-spacing: 0.025em;
  margin-bottom: ${theme.spacing[3]};
  backdrop-filter: blur(10px);

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
  }
`;

const ArticleTitle = styled.h1`
  font-size: ${theme.fontSizes['4xl']};
  font-weight: ${theme.fontWeights.bold};
  line-height: ${theme.lineHeights.tight};
  margin-bottom: ${theme.spacing[4]};
  color: ${theme.colors.white};
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes['3xl']};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${theme.fontSizes['2xl']};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xl};
    margin-bottom: ${theme.spacing[3]};
  }
`;

const ArticleExcerpt = styled.p`
  font-size: ${theme.fontSizes.lg};
  line-height: ${theme.lineHeights.relaxed};
  margin-bottom: ${theme.spacing[6]};
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes.base};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.sm};
    margin-bottom: ${theme.spacing[4]};
  }
`;

const ArticleMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[4]};
  margin-bottom: ${theme.spacing[6]};
  flex-wrap: wrap;

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[3]};
    margin-bottom: ${theme.spacing[4]};
  }
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  font-size: ${theme.fontSizes.sm};
  color: rgba(255, 255, 255, 0.8);

  svg {
    width: 16px;
    height: 16px;
  }
`;

const AuthorSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
`;

const AuthorAvatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: ${theme.borderRadius.full};
  border: 2px solid rgba(255, 255, 255, 0.3);

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 32px;
    height: 32px;
  }
`;

const AuthorInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[1]};
`;

const AuthorName = styled.span`
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.white};
`;

const ReadTime = styled.span`
  font-size: ${theme.fontSizes.xs};
  color: rgba(255, 255, 255, 0.7);
`;

const ActionButtons = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[4]};
  flex-wrap: wrap;

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[3]};
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  background: ${theme.colors.white};
  color: ${theme.colors.primary};
  padding: ${theme.spacing[3]} ${theme.spacing[6]};
  border-radius: ${theme.borderRadius.md};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.base};
  text-decoration: none;
  transition: ${theme.transitions.base};
  box-shadow: ${theme.shadows.md};

  &:hover {
    background: ${theme.colors.background.secondary};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.lg};
    text-decoration: none;
    color: ${theme.colors.primary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.white};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[4]};
    font-size: ${theme.fontSizes.sm};
  }
`;

const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  background: rgba(255, 255, 255, 0.2);
  color: ${theme.colors.white};
  padding: ${theme.spacing[3]} ${theme.spacing[6]};
  border-radius: ${theme.borderRadius.md};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.base};
  border: 2px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: ${theme.transitions.base};
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-2px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.white};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[4]};
    font-size: ${theme.fontSizes.sm};
  }
`;

const FeaturedImage = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  border-radius: ${theme.borderRadius.lg};
  overflow: hidden;
  box-shadow: ${theme.shadows.xl};

  @media (max-width: ${theme.breakpoints.lg}) {
    height: 350px;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    height: 300px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    height: 250px;
    border-radius: ${theme.borderRadius.md};
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  background: ${theme.colors.gray[300]};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const PlaceholderImage = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, ${theme.colors.gray[300]} 0%, ${theme.colors.gray[400]} 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.gray[600]};
  font-size: ${theme.fontSizes.sm};
  text-align: center;
  padding: ${theme.spacing[4]};
`;

const ImageOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  padding: ${theme.spacing[4]};
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
`;

const ImageCaption = styled.div`
  color: ${theme.colors.white};
  max-width: 80%;

  h3 {
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.semibold};
    margin-bottom: ${theme.spacing[1]};
  }

  p {
    font-size: ${theme.fontSizes.sm};
    color: rgba(255, 255, 255, 0.9);
    margin: 0;
  }
`;

const CategoryTags = styled.div`
  display: flex;
  gap: ${theme.spacing[2]};
  flex-wrap: wrap;
  margin-top: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-top: ${theme.spacing[3]};
  }
`;

const CategoryTag = styled.span`
  background: rgba(255, 255, 255, 0.2);
  color: ${theme.colors.white};
  padding: ${theme.spacing[1]} ${theme.spacing[3]};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.medium};
  backdrop-filter: blur(10px);

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
  }
`;

// Sample data for featured article
const featuredArticle = {
  id: 'featured-1',
  title: 'Transformasi Digital Pendidikan Tinggi Indonesia: Tantangan dan Peluang di Era 2024',
  excerpt: 'Eksplorasi mendalam tentang bagaimana universitas di Indonesia beradaptasi dengan teknologi digital untuk meningkatkan kualitas pendidikan dan aksesibilitas.',
  category: 'Kampus',
  subcategory: 'Program Akademik',
  author: {
    name: 'Dr. Sarah Wijaya',
    avatar: '/images/authors/sarah-wijaya.jpg',
    role: 'Editor Pendidikan'
  },
  publishedAt: '27 November 2024',
  readTime: '8 menit baca',
  image: '/images/articles/featured-digital-transformation.jpg',
  imageCaption: 'Mahasiswa menggunakan fasilitas digital di kampus modern',
  tags: ['Digitalisasi', 'Pendidikan Tinggi', 'Teknologi', 'Inovasi'],
  isTrending: true,
  isVideo: false,
  slug: 'transformasi-digital-pendidikan-tinggi-indonesia'
};

const HeroSection = () => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };
    return date.toLocaleDateString('id-ID', options);
  };

  return (
    <HeroContainer role="banner" aria-label="Artikel Utama">
      <HeroWrapper>
        <FeaturedArticle>
          {featuredArticle.isTrending && (
            <FeaturedBadge>
              <TrendingUp size={14} />
              Trending
            </FeaturedBadge>
          )}

          <ArticleTitle>
            {featuredArticle.title}
          </ArticleTitle>

          <ArticleExcerpt>
            {featuredArticle.excerpt}
          </ArticleExcerpt>

          <ArticleMeta>
            <AuthorSection>
              <AuthorAvatar
                src={featuredArticle.author.avatar}
                alt={featuredArticle.author.name}
                onError={handleImageError}
                style={{ display: imageError ? 'none' : 'block' }}
              />
              {imageError && (
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: theme.colors.gray[300],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: theme.colors.gray[600],
                    fontSize: theme.fontSizes.sm,
                    fontWeight: theme.fontWeights.semibold
                  }}
                >
                  {featuredArticle.author.name.split(' ').map(n => n[0]).join('')}
                </div>
              )}
              <AuthorInfo>
                <AuthorName>{featuredArticle.author.name}</AuthorName>
                <ReadTime>{featuredArticle.readTime}</ReadTime>
              </AuthorInfo>
            </AuthorSection>

            <MetaItem>
              <Calendar size={16} />
              {formatDate(featuredArticle.publishedAt)}
            </MetaItem>

            <MetaItem>
              <Clock size={16} />
              {featuredArticle.readTime}
            </MetaItem>
          </ArticleMeta>

          <ActionButtons>
            <PrimaryButton to={`/artikel/${featuredArticle.slug}`}>
              Baca Selengkapnya
              <ArrowRight size={20} />
            </PrimaryButton>

            {featuredArticle.isVideo && (
              <SecondaryButton aria-label="Tonton video artikel">
                <Play size={20} />
                Tonton Video
              </SecondaryButton>
            )}
          </ActionButtons>

          <CategoryTags>
            <CategoryTag>{featuredArticle.category}</CategoryTag>
            <CategoryTag>{featuredArticle.subcategory}</CategoryTag>
            {featuredArticle.tags.map((tag, index) => (
              <CategoryTag key={index}>{tag}</CategoryTag>
            ))}
          </CategoryTags>
        </FeaturedArticle>

        <FeaturedImage role="img" aria-labelledby="featured-image-caption">
          <ImageContainer>
            {!imageError ? (
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                onError={handleImageError}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            ) : (
              <PlaceholderImage>
                <div>
                  <div style={{ fontSize: theme.fontSizes['3xl'], marginBottom: theme.spacing[2] }}>
                    📚
                  </div>
                  <div>Gambar tidak tersedia</div>
                </div>
              </PlaceholderImage>
            )}
          </ImageContainer>

          <ImageOverlay>
            <ImageCaption>
              <h3 id="featured-image-caption">{featuredArticle.imageCaption}</h3>
              <p>© Progressive Media 2024</p>
            </ImageCaption>
          </ImageOverlay>
        </FeaturedImage>
      </HeroWrapper>
    </HeroContainer>
  );
};

export default HeroSection;