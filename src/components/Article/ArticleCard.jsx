import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Calendar, Clock, User, ArrowRight, Eye, MessageCircle, Share2, TrendingUp, Bookmark, Star, Hash } from 'lucide-react';
import theme from '../../styles/theme';

const CardContainer = styled.article`
  background: ${theme.colors.white};
  border-radius: ${props => props.variant === 'featured' ? theme.borderRadius.lg : theme.borderRadius.md};
  box-shadow: ${props => props.variant === 'featured' ? theme.shadows.lg : theme.shadows.sm};
  overflow: hidden;
  transition: ${theme.transitions.base};
  border: 1px solid ${theme.colors.border.light};
  display: ${props => props.variant === 'compact' ? 'flex' : 'block'};
  flex-direction: ${props => props.variant === 'compact' ? 'row' : 'column'};
  gap: ${props => props.variant === 'compact' ? theme.spacing[3] : '0'};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.variant === 'featured' ? theme.shadows.xl : theme.shadows.md};
    border-color: ${theme.colors.border.secondary};
  }

  &:focus-within {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    border-radius: ${theme.borderRadius.md};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing[3]};
  }
`;

const CardLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  display: contents;
`;

const RankNumber = styled.div`
  position: absolute;
  top: ${theme.spacing[3]};
  left: ${theme.spacing[3]};
  width: ${props => props.variant === 'compact' ? '28px' : '36px'};
  height: ${props => props.variant === 'compact' ? '28px' : '36px'};
  background: ${props => props.rank <= 3 ? theme.colors.primary : theme.colors.gray[500]};
  color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${theme.fontWeights.bold};
  font-size: ${props => props.variant === 'compact' ? theme.fontSizes.sm : theme.fontSizes.base};
  z-index: ${theme.zIndex.docked};
  box-shadow: ${theme.shadows.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    width: ${props => props.variant === 'compact' ? '24px' : '32px'};
    height: ${props => props.variant === 'compact' ? '24px' : '32px'};
    font-size: ${props => props.variant === 'compact' ? theme.fontSizes.xs : theme.fontSizes.sm};
    top: ${theme.spacing[2]};
    left: ${theme.spacing[2]};
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: ${props =>
    props.variant === 'featured' ? '300px' :
    props.variant === 'compact' ? '120px' :
    props.variant === 'horizontal' ? '160px' :
    '200px'
  };
  overflow: hidden;
  background: ${theme.colors.gray[200]};

  ${props => props.variant === 'compact' && `
    flex-shrink: 0;
    width: 120px;
    height: 120px;
    border-radius: ${theme.borderRadius.md};
    margin-right: ${theme.spacing[3]};
  `}

  @media (max-width: ${theme.breakpoints.lg}) {
    height: ${props =>
      props.variant === 'featured' ? '280px' :
      props.variant === 'horizontal' ? '140px' :
      '180px'
    };
  }

  @media (max-width: ${theme.breakpoints.md}) {
    height: ${props =>
      props.variant === 'featured' ? '250px' :
      props.variant === 'horizontal' ? '120px' :
      '160px'
    };
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    ${props => props.variant === 'compact' && `
      width: 100%;
      height: 200px;
      margin-right: 0;
      margin-bottom: ${theme.spacing[3]};
    `}

    height: ${props =>
      props.variant === 'featured' ? '200px' :
      props.variant === 'horizontal' ? '100px' :
      '150px'
    };
  }
`;

const ArticleImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: ${theme.transitions.slow};

  ${CardContainer}:hover & {
    transform: scale(1.05);
  }
`;

const ImageOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${props => props.variant === 'featured'
    ? 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%)'
    : 'linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.4) 100%)'
  };
  opacity: 0;
  transition: ${theme.transitions.base};

  ${CardContainer}:hover & {
    opacity: 1;
  }
`;

const CategoryBadge = styled.span`
  position: ${props => props.overlay ? 'absolute' : 'relative'};
  ${props => props.overlay && `
    top: ${theme.spacing[3]};
    right: ${theme.spacing[3]};
    z-index: ${theme.zIndex.docked};
  `}
  background: ${props => theme.colors.categories[props.category] || theme.colors.primary};
  color: ${theme.colors.white};
  padding: ${props => props.overlay ? `${theme.spacing[1]} ${theme.spacing[3]}` : `${theme.spacing[1]} ${theme.spacing[2]}`};
  border-radius: ${theme.borderRadius.full};
  font-size: ${props => props.overlay ? theme.fontSizes.xs : theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.semibold};
  text-transform: uppercase;
  letter-spacing: 0.025em;
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  ${props => props.overlay && 'backdrop-filter: blur(10px);'};
  margin-bottom: ${props => props.overlay ? '0' : theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.sm}) {
    ${props => props.overlay && `
      top: ${theme.spacing[2]};
      right: ${theme.spacing[2]};
      font-size: 10px;
      padding: ${theme.spacing[1]} ${theme.spacing[2]};
    `}
  }
`;

const ContentContainer = styled.div`
  padding: ${props =>
    props.variant === 'featured' ? `${theme.spacing[6]} ${theme.spacing[6]} ${theme.spacing[6]} 0` :
    props.variant === 'compact' ? `${theme.spacing[2]} ${theme.spacing[3]} ${theme.spacing[3]} 0` :
    `${theme.spacing[4]} ${theme.spacing[4]} ${theme.spacing[4]} 0`
  };
  flex: 1;
  display: flex;
  flex-direction: column;

  ${props => props.variant === 'compact' && `
    padding-right: ${theme.spacing[3]};
  `}

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${props =>
      props.variant === 'featured' ? `${theme.spacing[5]} ${theme.spacing[5]} ${theme.spacing[5]} 0` :
      props.variant === 'compact' ? `${theme.spacing[3]} ${theme.spacing[4]} ${theme.spacing[4]} 0` :
      `${theme.spacing[3]} ${theme.spacing[4]} ${theme.spacing[4]} 0`
    };
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${props =>
      props.variant === 'featured' ? `${theme.spacing[4]} ${theme.spacing[4]} ${theme.spacing[4]} ${theme.spacing[4]}` :
      props.variant === 'compact' ? `${theme.spacing[3]} ${theme.spacing[3]} ${theme.spacing[3]} ${theme.spacing[3]}` :
      `${theme.spacing[3]} ${theme.spacing[3]} ${theme.spacing[3]} ${theme.spacing[3]}`
    };
  }
`;

const ArticleTitle = styled.h3`
  font-size: ${props =>
    props.variant === 'featured' ? theme.fontSizes['2xl'] :
    props.variant === 'compact' ? theme.fontSizes.base :
    props.variant === 'horizontal' ? theme.fontSizes.lg :
    theme.fontSizes.lg
  };
  font-weight: ${props => props.variant === 'featured' ? theme.fontWeights.bold : theme.fontWeights.semibold};
  line-height: ${props => props.variant === 'featured' ? theme.lineHeights.tight : theme.lineHeights.snug};
  color: ${theme.colors.text.primary};
  margin: 0 0 ${theme.spacing[3]} 0;
  display: -webkit-box;
  -webkit-line-clamp: ${props => props.variant === 'compact' ? 2 : 3};
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  min-height: ${props => props.variant === 'featured' ? '2.5em' : props.variant === 'compact' ? '2.4em' : '3.6em'};

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${props =>
      props.variant === 'featured' ? theme.fontSizes.xl :
      props.variant === 'compact' ? theme.fontSizes.sm :
      props.variant === 'horizontal' ? theme.fontSizes.base :
      theme.fontSizes.base
    };
  }

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${props =>
      props.variant === 'featured' ? theme.fontSizes.lg :
      props.variant === 'compact' ? theme.fontSizes.sm :
      props.variant === 'horizontal' ? theme.fontSizes.sm :
      theme.fontSizes.sm
    };
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${props =>
      props.variant === 'featured' ? theme.fontSizes.base :
      props.variant === 'compact' ? theme.fontSizes.sm :
      props.variant === 'horizontal' ? theme.fontSizes.sm :
      theme.fontSizes.sm
    };
    -webkit-line-clamp: 2;
  }
`;

const ArticleExcerpt = styled.p`
  font-size: ${props =>
    props.variant === 'featured' ? theme.fontSizes.base :
    props.variant === 'compact' ? theme.fontSizes.xs :
    props.variant === 'horizontal' ? theme.fontSizes.sm :
    theme.fontSizes.sm
  };
  line-height: ${theme.lineHeights.snug};
  color: ${theme.colors.text.secondary};
  margin: 0 0 ${theme.spacing[4]} 0;
  display: -webkit-box;
  -webkit-line-clamp: ${props => props.variant === 'compact' ? 2 : 3};
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;

  ${props => props.variant === 'featured' && `
    -webkit-line-clamp: 4;
    max-width: 600px;
  `}

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${props =>
      props.variant === 'featured' ? theme.fontSizes.sm :
      props.variant === 'compact' ? theme.fontSizes.xs :
      props.variant === 'horizontal' ? theme.fontSizes.xs :
      theme.fontSizes.xs
    };
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${props =>
      props.variant === 'featured' ? theme.fontSizes.sm :
      props.variant === 'compact' ? theme.fontSizes.xs :
      props.variant === 'horizontal' ? theme.fontSizes.xs :
      theme.fontSizes.xs
    };
    -webkit-line-clamp: 2;
  }
`;

const MetadataContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[4]};
  flex-wrap: wrap;
  margin-top: auto;

  ${props => props.variant === 'trending' && `
    gap: ${theme.spacing[2]};
  `}

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[3]};
    flex-wrap: wrap;
  }
`;

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  font-size: ${props => props.variant === 'compact' ? theme.fontSizes.xs : theme.fontSizes.sm};
  color: ${theme.colors.text.tertiary};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
    gap: ${theme.spacing[1]};
  }
`;

const AuthorAvatar = styled.img`
  width: ${props => props.variant === 'compact' ? '20px' : '24px'};
  height: ${props => props.variant === 'compact' ? '20px' : '24px'};
  border-radius: ${theme.borderRadius.full};
  object-fit: cover;
  border: 1px solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.sm}) {
    width: ${props => props.variant === 'compact' ? '18px' : '20px'};
    height: ${props => props.variant === 'compact' ? '18px' : '20px'};
  }
`;

const AuthorName = styled.span`
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.text.secondary};

  @media (max-width: ${theme.breakpoints.sm}) {
    display: ${props => props.variant === 'compact' ? 'none' : 'block'};
  }
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  font-size: ${props => props.variant === 'compact' ? theme.fontSizes.xs : theme.fontSizes.sm};
  color: ${theme.colors.text.tertiary};

  svg {
    width: ${props => props.variant === 'compact' ? '14px' : '16px'};
    height: ${props => props.variant === 'compact' ? '14px' : '16px'};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};

    svg {
      width: ${props => props.variant === 'compact' ? '12px' : '14px'};
      height: ${props => props.variant === 'compact' ? '12px' : '14px'};
    }
  }
`;

const StatsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  margin-left: auto;

  ${props => props.variant === 'trending' && `
    margin-left: 0;
    gap: ${theme.spacing[2]};
  `}

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[2]};
    margin-left: ${props => props.variant === 'trending' ? '0' : 'auto'};
    flex-wrap: wrap;
  }
`;

const StatItem = styled.span`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};

  svg {
    width: 14px;
    height: 14px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    svg {
      width: 12px;
      height: 12px;
    }
  }
`;

const ActionButtons = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  opacity: 0;
  transform: translateY(10px);
  transition: ${theme.transitions.base};

  ${CardContainer}:hover & {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: ${props => props.active ? theme.colors.primary : theme.colors.background.secondary};
  color: ${props => props.active ? theme.colors.white : theme.colors.text.tertiary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.full};
  cursor: pointer;
  transition: ${theme.transitions.base};

  &:hover {
    background: ${props => props.active ? theme.colors.primaryDark : theme.colors.background.tertiary};
    color: ${props => props.active ? theme.colors.white : theme.colors.text.secondary};
    border-color: ${props => props.active ? theme.colors.primaryDark : theme.colors.border.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 28px;
    height: 28px;
  }
`;

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return 'Kemarin';
  if (diffDays === 0) return 'Hari ini';
  if (diffDays <= 7) return `${diffDays} hari yang lalu`;

  const options = { day: 'numeric', month: 'short', year: 'numeric' };
  return date.toLocaleDateString('id-ID', options);
};

const ArticleCard = ({
  article,
  variant = 'default',
  rank = null,
  showRank = true,
  actions = ['bookmark', 'share'],
  ...props
}) => {
  const [bookmarked, setBookmarked] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);

  const handleBookmark = (e) => {
    e.preventDefault();
    setBookmarked(!bookmarked);
  };

  const handleShare = (e) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.origin + `/artikel/${article.slug || article.id}`
      });
    } else {
      navigator.clipboard.writeText(window.location.origin + `/artikel/${article.slug || article.id}`);
    }
  };

  return (
    <CardContainer variant={variant} {...props}>
      <CardLink to={`/artikel/${article.slug || article.id}`}>
        {showRank && rank && (
          <RankNumber variant={variant} rank={rank}>
            {rank}
          </RankNumber>
        )}

        <ImageContainer variant={variant}>
          {article.image && !imageError ? (
            <>
              <ArticleImage
                src={article.image}
                alt={article.title}
                onError={() => setImageError(true)}
              />
              <ImageOverlay variant={variant} />
            </>
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                background: theme.colors.gray[200],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: theme.colors.gray[500],
                fontSize: theme.fontSizes.lg
              }}
            >
              📰
            </div>
          )}

          {variant === 'featured' && (
            <CategoryBadge category={article.category.toLowerCase()} overlay>
              {article.category}
            </CategoryBadge>
          )}
        </ImageContainer>

        <ContentContainer variant={variant}>
          {variant !== 'featured' && variant !== 'compact' && (
            <CategoryBadge category={article.category.toLowerCase()}>
              {article.category}
            </CategoryBadge>
          )}

          <ArticleTitle variant={variant}>
            {article.title}
          </ArticleTitle>

          {article.excerpt && (
            <ArticleExcerpt variant={variant}>
              {article.excerpt}
            </ArticleExcerpt>
          )}

          <MetadataContainer variant={variant}>
            <AuthorInfo variant={variant}>
              {article.authorAvatar && !imageError ? (
                <AuthorAvatar
                  src={article.authorAvatar}
                  alt={article.author}
                  variant={variant}
                />
              ) : (
                <div
                  style={{
                    width: variant === 'compact' ? '20px' : '24px',
                    height: variant === 'compact' ? '20px' : '24px',
                    borderRadius: '50%',
                    background: theme.colors.gray[300],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: variant === 'compact' ? '10px' : '12px',
                    color: theme.colors.gray[600]
                  }}
                >
                  {(article.author || 'A').split(' ').map(n => n[0]).join('')}
                </div>
              )}
              <AuthorName variant={variant}>{article.author}</AuthorName>
            </AuthorInfo>

            <MetaItem variant={variant}>
              <Calendar size={variant === 'compact' ? 14 : 16} />
              {formatDate(article.date)}
            </MetaItem>

            <MetaItem variant={variant}>
              <Clock size={variant === 'compact' ? 14 : 16} />
              {article.readTime}
            </MetaItem>

            {variant === 'trending' && (
              <StatItem>
                <TrendingUp size={14} />
                Trending
              </StatItem>
            )}

            <StatsContainer variant={variant}>
              {article.views && (
                <StatItem>
                  <Eye size={14} />
                  {article.views}
                </StatItem>
              )}

              {article.comments && (
                <StatItem>
                  <MessageCircle size={14} />
                  {article.comments}
                </StatItem>
              )}
            </StatsContainer>
          </MetadataContainer>
        </ContentContainer>
      </CardLink>

      {variant === 'featured' && actions.length > 0 && (
        <ActionButtons>
          {actions.includes('bookmark') && (
            <ActionButton
              active={bookmarked}
              onClick={handleBookmark}
              aria-label={bookmarked ? 'Hapus dari bookmark' : 'Tambah ke bookmark'}
            >
              <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
            </ActionButton>
          )}

          {actions.includes('share') && (
            <ActionButton
              onClick={handleShare}
              aria-label="Bagikan artikel"
            >
              <Share2 size={16} />
            </ActionButton>
          )}
        </ActionButtons>
      )}
    </CardContainer>
  );
};

export default ArticleCard;