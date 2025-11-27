import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Helmet } from 'react-helmet';
import HeroSection from '../../components/Hero/HeroSection';
import Sidebar from '../../components/Sidebar/Sidebar';
import ArticleCard from '../../components/Article/ArticleCard';
import LoadingSpinner from '../../components/UI/LoadingSpinner/LoadingSpinner';
import theme from '../../styles/theme';

const HomepageContainer = styled.div`
  min-height: 100vh;
  background: ${theme.colors.background.primary};
`;

const HomepageWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing[4]};

  @media (min-width: ${theme.breakpoints.lg}) {
    padding: 0 ${theme.spacing[8]};
  }
`;

const MainContent = styled.main`
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: ${theme.spacing[8]};
  margin-top: ${theme.spacing[8]};

  @media (max-width: ${theme.breakpoints.xl}) {
    gap: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing[6]};
    margin-top: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[4]};
    margin-top: ${theme.spacing[4]};
  }
`;

const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[8]};

  @media (max-width: ${theme.breakpoints.lg}) {
    gap: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[4]};
  }
`;

const CategorySection = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[3]};
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: ${theme.spacing[3]};
  border-bottom: 2px solid ${theme.colors.border.primary};
  margin-bottom: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.spacing[2]};
    margin-bottom: ${theme.spacing[3]};
  }
`;

const SectionTitle = styled.h2`
  font-size: ${theme.fontSizes['2xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.text.primary};
  margin: 0;
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes.xl};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.lg};
  }
`;

const CategoryBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  background: ${props => theme.colors.categories[props.category] || theme.colors.primary};
  color: ${theme.colors.white};
  padding: ${theme.spacing[1]} ${theme.spacing[3]};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semibold};
  text-transform: uppercase;
  letter-spacing: 0.025em;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
  }
`;

const ViewAllButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  color: ${theme.colors.primary};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  text-decoration: none;
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  border-radius: ${theme.borderRadius.base};
  transition: ${theme.transitions.base};

  &:hover {
    background: ${theme.colors.background.secondary};
    text-decoration: none;
    color: ${theme.colors.primaryDark};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
  }
`;

const ArticleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.spacing[6]};

  @media (max-width: ${theme.breakpoints.xl}) {
    gap: ${theme.spacing[4]};
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: ${theme.spacing[4]};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: ${theme.spacing[3]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing[4]};
  }
`;

const FeaturedGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${theme.spacing[6]};
  margin-bottom: ${theme.spacing[8]};

  @media (max-width: ${theme.breakpoints.xl}) {
    gap: ${theme.spacing[4]};
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing[6]};
    margin-bottom: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[4]};
    margin-bottom: ${theme.spacing[4]};
  }
`;

const FeaturedMain = styled.div`
  grid-column: 1 / span 1;

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-column: 1 / span 1;
  }
`;

const FeaturedSide = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.lg}) {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: ${theme.spacing[4]};
  }
`;

const TrendingSection = styled.section`
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing[6]};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[4]};
  }
`;

const TrendingHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  margin-bottom: ${theme.spacing[4]};

  h3 {
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.bold};
    color: ${theme.colors.text.primary};
    margin: 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[3]};

    h3 {
      font-size: ${theme.fontSizes.base};
    }
  }
`;

const TrendingFire = styled.span`
  color: ${theme.colors.error};
  animation: pulse 1.5s ease-in-out infinite;
`;

const TrendingList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  counter-reset: trending-counter;
`;

const TrendingItem = styled.li`
  position: relative;
  padding-left: ${theme.spacing[8]};
  margin-bottom: ${theme.spacing[4]};

  &::before {
    content: counter(trending-counter);
    counter-increment: trending-counter;
    position: absolute;
    left: 0;
    top: 0;
    width: 24px;
    height: 24px;
    background: ${props => props.rank <= 3 ? theme.colors.primary : theme.colors.gray[400]};
    color: ${theme.colors.white};
    border-radius: ${theme.borderRadius.full};
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: ${theme.fontWeights.semibold};
    font-size: ${theme.fontSizes.sm};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding-left: ${theme.spacing[6]};
    margin-bottom: ${theme.spacing[3]};

    &::before {
      width: 20px;
      height: 20px;
      font-size: ${theme.fontSizes.xs};
    }
  }
`;

const NewsletterSection = styled.section`
  background: linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryLight} 100%);
  color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing[8]};
  margin: ${theme.spacing[8]} 0;
  text-align: center;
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

  @media (max-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing[6]};
    margin: ${theme.spacing[6]} 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[4]};
    margin: ${theme.spacing[4]} 0;
  }
`;

const NewsletterContent = styled.div`
  position: relative;
  z-index: 1;
`;

const NewsletterTitle = styled.h2`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  margin-bottom: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes['2xl']};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xl};
    margin-bottom: ${theme.spacing[3]};
  }
`;

const NewsletterDescription = styled.p`
  font-size: ${theme.fontSizes.lg};
  line-height: ${theme.lineHeights.relaxed};
  margin-bottom: ${theme.spacing[6]};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes.base};
    margin-bottom: ${theme.spacing[4]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.sm};
    margin-bottom: ${theme.spacing[4]};
  }
`;

// Sample data
const sampleArticles = [
  {
    id: 1,
    title: 'Beasiswa Pemerintah Indonesia 2024: Panduan Lengkap Pendaftaran',
    excerpt: 'Informasi lengkap mengenai beasiswa pemerintah Indonesia untuk tahun 2024, termasuk persyaratan, jadwal, dan tips pendaftaran.',
    category: 'Mahasiswa',
    subcategory: 'Beasiswa',
    author: 'Andi Pratama',
    date: '2024-11-27',
    readTime: '5 menit',
    image: '/images/articles/beasiswa-2024.jpg',
    featured: true,
    trending: true
  },
  {
    id: 2,
    title: 'Inovasi Digital: Universitas Indonesia Luncurkan Platform Pembelajaran Hybrid',
    excerpt: 'UI meluncurkan platform pembelajaran hybrid yang menggabungkan pembelajaran online dan offline untuk meningkatkan kualitas pendidikan.',
    category: 'Kampus',
    subcategory: 'Program Akademik',
    author: 'Dr. Sarah Wijaya',
    date: '2024-11-26',
    readTime: '7 menit',
    image: '/images/articles/ui-hybrid-learning.jpg',
    featured: false,
    trending: true
  },
  {
    id: 3,
    title: 'Pemilihan Ketua BEM UGM 2024: Profil Kandidat dan Visi Misi',
    excerpt: 'Tiga kandidat maju dalam pemilihan Ketua BEM UGM 2024 dengan berbagai visi dan misi untuk kemajuan mahasiswa.',
    category: 'Organisasi',
    subcategory: 'BEM Updates',
    author: 'Rizky Ahmad',
    date: '2024-11-25',
    readTime: '4 menit',
    image: '/images/articles/bem-ugm-2024.jpg',
    featured: false,
    trending: true
  },
  {
    id: 4,
    title: 'Festival Budaya Kampus ITB 2024: Menampilkan Keanekaragaman Budaya Indonesia',
    excerpt: 'ITB kembali menyelenggarakan Festival Budaya Kampus yang menampilkan berbagai pertunjukan seni dan budaya dari seluruh Indonesia.',
    category: 'Event',
    subcategory: 'Cultural Events',
    author: 'Maya Sari',
    date: '2024-11-24',
    readTime: '6 menit',
    image: '/images/articles/itb-culture-fest.jpg',
    featured: false,
    trending: false
  },
  {
    id: 5,
    title: 'Tips Menulis Skripsi yang Baik dan Benar untuk Mahasiswa Tingkat Akhir',
    excerpt: 'Panduan lengkap untuk mahasiswa tingkat akhir dalam menulis skripsi yang berkualitas dan sesuai dengan standar akademik.',
    category: 'Mahasiswa',
    subcategory: 'Tips Karir',
    author: 'Prof. Dr. Budi Santoso',
    date: '2024-11-23',
    readTime: '8 menit',
    image: '/images/articles/tips-skripsi.jpg',
    featured: false,
    trending: true
  }
];

const categorySections = [
  {
    id: 'kampus',
    title: 'Berita Kampus',
    category: 'kampus',
    color: 'kampus',
    articles: sampleArticles.filter(article => article.category === 'Kampus').slice(0, 3)
  },
  {
    id: 'organisasi',
    title: 'Organisasi Mahasiswa',
    category: 'organisasi',
    color: 'organisasi',
    articles: sampleArticles.filter(article => article.category === 'Organisasi').slice(0, 3)
  },
  {
    id: 'mahasiswa',
    title: 'Kehidupan Mahasiswa',
    category: 'mahasiswa',
    color: 'mahasiswa',
    articles: sampleArticles.filter(article => article.category === 'Mahasiswa').slice(0, 3)
  }
];

const trendingArticles = sampleArticles
  .filter(article => article.trending)
  .slice(0, 5);

const Homepage = () => {
  const [loading, setLoading] = useState(true);
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    // Simulate loading data
    const loadArticles = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setArticles(sampleArticles);
      setLoading(false);
    };

    loadArticles();
  }, []);

  if (loading) {
    return (
      <HomepageContainer>
        <HomepageWrapper>
          <LoadingSpinner variant="dots" text="Memuat berita terkini..." />
        </HomepageWrapper>
      </HomepageContainer>
    );
  }

  return (
    <HomepageContainer>
      <Helmet>
        <title>Progressive Media - Portal Berita Pendidikan Indonesia</title>
        <meta name="description" content="Progressive dan Penuh Fakta - Portal berita kampus, organisasi mahasiswa, dan pendidikan Indonesia terkini." />
        <meta name="keywords" content="berita kampus, pendidikan indonesia, organisasi mahasiswa, beasiswa, kompetisi, event mahasiswa" />
        <link rel="canonical" href="https://promedia.id" />

        {/* Open Graph */}
        <meta property="og:title" content="Progressive Media - Portal Berita Pendidikan Indonesia" />
        <meta property="og:description" content="Progressive dan Penuh Fakta - Portal berita kampus dan pendidikan Indonesia" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://promedia.id" />
        <meta property="og:image" content="https://promedia.id/images/og-homepage.jpg" />
        <meta property="og:site_name" content="Progressive Media" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@promedia_id" />
        <meta name="twitter:title" content="Progressive Media - Portal Berita Pendidikan Indonesia" />
        <meta name="twitter:description" content="Progressive dan Penuh Fakta - Portal berita kampus dan pendidikan Indonesia" />
        <meta name="twitter:image" content="https://promedia.id/images/twitter-homepage.jpg" />
      </Helmet>

      <HeroSection />

      <HomepageWrapper>
        <MainContent>
          <ContentSection>
            {/* Featured Articles */}
            <CategorySection>
              <SectionHeader>
                <SectionTitle>
                  <CategoryBadge category="primary">
                    Trending
                  </CategoryBadge>
                  Berita Utama
                </SectionTitle>
                <ViewAllButton href="/kategori/trending">
                  Lihat Semua
                </ViewAllButton>
              </SectionHeader>

              <FeaturedGrid>
                <FeaturedMain>
                  {articles.find(article => article.featured) && (
                    <ArticleCard
                      article={articles.find(article => article.featured)}
                      variant="featured"
                    />
                  )}
                </FeaturedMain>
                <FeaturedSide>
                  {trendingArticles.slice(0, 2).map((article, index) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      variant="compact"
                      rank={index + 1}
                    />
                  ))}
                </FeaturedSide>
              </FeaturedGrid>
            </CategorySection>

            {/* Trending Articles */}
            <TrendingSection aria-labelledby="trending-title">
              <TrendingHeader>
                <TrendingFire>🔥</TrendingFire>
                <h3 id="trending-title">Sedang Trending</h3>
              </TrendingHeader>
              <TrendingList role="list">
                {trendingArticles.map((article, index) => (
                  <TrendingItem
                    key={article.id}
                    rank={index + 1}
                    role="listitem"
                  >
                    <ArticleCard
                      article={article}
                      variant="trending"
                      showRank={false}
                    />
                  </TrendingItem>
                ))}
              </TrendingList>
            </TrendingSection>

            {/* Category Sections */}
            {categorySections.map(section => (
              <CategorySection key={section.id}>
                <SectionHeader>
                  <SectionTitle>
                    <CategoryBadge category={section.color}>
                      {section.title}
                    </CategoryBadge>
                  </SectionTitle>
                  <ViewAllButton href={`/kategori/${section.category}`}>
                    Lihat Semua
                  </ViewAllButton>
                </SectionHeader>

                <ArticleGrid>
                  {section.articles.map(article => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      variant="default"
                    />
                  ))}
                </ArticleGrid>
              </CategorySection>
            ))}

            {/* Newsletter Section */}
            <NewsletterSection aria-labelledby="newsletter-title">
              <NewsletterContent>
                <NewsletterTitle id="newsletter-title">
                  Dapatkan Berita Terkini
                </NewsletterTitle>
                <NewsletterDescription>
                  Bergabung dengan newsletter Progressive Media dan dapatkan informasi terkini seputar pendidikan Indonesia langsung di inbox Anda.
                </NewsletterDescription>
                {/* Newsletter form will be rendered here */}
                <LoadingSpinner.NewsletterForm />
              </NewsletterContent>
            </NewsletterSection>
          </ContentSection>

          {/* Sidebar */}
          <Sidebar />
        </MainContent>
      </HomepageWrapper>
    </HomepageContainer>
  );
};

export default Homepage;