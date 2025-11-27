import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ArticleCard from '../../components/Article/ArticleCard';
import LoadingSpinner from '../../components/UI/LoadingSpinner/LoadingSpinner';
import theme from '../../styles/theme';

const CategoryContainer = styled.div`
  min-height: 100vh;
  background: ${theme.colors.background.primary};
`;

const CategoryWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing[8]} ${theme.spacing[4]};

  @media (min-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing[8]} ${theme.spacing[8]};
  }
`;

const CategoryHeader = styled.header`
  margin-bottom: ${theme.spacing[8]};
  text-align: center;

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[6]};
  }
`;

const CategoryTitle = styled.h1`
  font-size: ${theme.fontSizes['4xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes['3xl']};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${theme.fontSizes['2xl']};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xl};
  }
`;

const CategoryDescription = styled.p`
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.lineHeights.relaxed};
  max-width: 800px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes.base};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.sm};
  }
`;

const ArticleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.spacing[6]};
  margin-bottom: ${theme.spacing[8]};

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

const EmptyState = styled.div`
  text-align: center;
  padding: ${theme.spacing[12]} ${theme.spacing[4]};
  color: ${theme.colors.text.tertiary};

  h2 {
    font-size: ${theme.fontSizes.xl};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing[3]};
  }

  p {
    font-size: ${theme.fontSizes.base};
    margin-bottom: ${theme.spacing[4]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[8]} ${theme.spacing[4]};
  }
`;

// Sample articles data (filtered by category)
const getArticlesByCategory = (category) => {
  const allArticles = [
    {
      id: 1,
      title: 'Beasiswa Pemerintah Indonesia 2024 Dibuka',
      excerpt: 'Pemerintah kembali membuka pendaftaran beasiswa untuk tahun 2024. Simak informasi lengkapnya di sini.',
      category: 'Mahasiswa',
      subcategory: 'Beasiswa',
      author: 'Ahmad Rizki',
      date: '2024-11-27',
      readTime: '5 menit',
      image: '/images/articles/beasiswa-2024.jpg'
    },
    {
      id: 2,
      title: 'Transformasi Digital di Kampus Indonesia',
      excerpt: 'Berbagai universitas di Indonesia mulai mengadopsi teknologi digital untuk meningkatkan kualitas pembelajaran.',
      category: 'Kampus',
      subcategory: 'Program Akademik',
      author: 'Dr. Sarah Wijaya',
      date: '2024-11-26',
      readTime: '7 menit',
      image: '/images/articles/digital-campus.jpg'
    },
    {
      id: 3,
      title: 'Panduan Lengkap Pemilihan BEM 2024',
      excerpt: 'Simak panduan lengkap untuk mengikuti pemilihan BEM di kampus Anda tahun 2024.',
      category: 'Organisasi',
      subcategory: 'BEM Updates',
      author: 'Rizky Ahmad',
      date: '2024-11-25',
      readTime: '4 menit',
      image: '/images/articles/bem-election.jpg'
    },
    {
      id: 4,
      title: 'Festival Budaya Kampus ITB 2024',
      excerpt: 'ITB kembali menyelenggarakan festival budaya tahunan yang menampilkan keanekaragaman budaya Indonesia.',
      category: 'Event',
      subcategory: 'Cultural Events',
      author: 'Maya Sari',
      date: '2024-11-24',
      readTime: '6 menit',
      image: '/images/articles/culture-fest.jpg'
    },
    {
      id: 5,
      title: 'Tips Sukses Menjadi Mahasiswa Berprestasi',
      excerpt: 'Pelajari tips dan trik untuk menjadi mahasiswa berprestasi yang sukses di berbagai bidang.',
      category: 'Mahasiswa',
      subcategory: 'Tips Karir',
      author: 'Prof. Dr. Budi Santoso',
      date: '2024-11-23',
      readTime: '8 menit',
      image: '/images/articles/achievement-tips.jpg'
    }
  ];

  return allArticles.filter(article =>
    article.category.toLowerCase() === category.toLowerCase()
  );
};

const categoryInfo = {
  kampus: {
    title: 'Berita Kampus',
    description: 'Informasi terkini seputar kehidupan kampus, pengumuman universitas, program akademik, dan berita pendidikan tinggi di Indonesia.',
    color: theme.colors.categories.kampus
  },
  organisasi: {
    title: 'Organisasi Mahasiswa',
    description: 'Update terbaru seputar BEM, UKM, kegiatan organisasi, pemilihan ketua organisasi, dan berita kemahasiswaan.',
    color: theme.colors.categories.organisasi
  },
  mahasiswa: {
    title: 'Kehidupan Mahasiswa',
    description: 'Tips, panduan, dan cerita inspiratif seputar kehidupan mahasiswa, karir, beasiswa, dan pengembangan diri.',
    color: theme.colors.categories.mahasiswa
  },
  event: {
    title: 'Event Mahasiswa',
    description: 'Informasi lengkap seputar event, festival, lomba, workshop, seminar, dan kegiatan kemahasiswaan di seluruh Indonesia.',
    color: theme.colors.categories.event
  },
  opini: {
    title: 'Opini & Artikel',
    description: 'Kumpulan opini, artikel tamu, perspektif mahasiswa, dan analisis mendalam seputar pendidikan dan isu-isu terkini.',
    color: theme.colors.categories.opini
  },
  beasiswa: {
    title: 'Beasiswa',
    description: 'Informasi lengkap seputar beasiswa pemerintah, swasta, luar negeri, dan tips mendapatkan beasiswa impian Anda.',
    color: theme.colors.categories.beasiswa
  }
};

const CategoryPage = () => {
  const { category } = useParams();
  const [loading, setLoading] = React.useState(true);
  const [articles, setArticles] = React.useState([]);

  React.useEffect(() => {
    // Simulate loading data
    const loadArticles = async () => {
      setLoading(true);
      try {
        // In real app, fetch from API
        await new Promise(resolve => setTimeout(resolve, 1000));
        const categoryArticles = getArticlesByCategory(category);
        setArticles(categoryArticles);
      } catch (error) {
        console.error('Failed to load articles:', error);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, [category]);

  const categoryData = categoryInfo[category] || {
    title: category,
    description: `Berita dan informasi seputar ${category}.`,
    color: theme.colors.primary
  };

  if (loading) {
    return (
      <CategoryContainer>
        <Header />
        <CategoryWrapper>
          <LoadingSpinner variant="dots" text="Memuat berita..." fullScreen />
        </CategoryWrapper>
        <Footer />
      </CategoryContainer>
    );
  }

  return (
    <CategoryContainer>
      <Helmet>
        <title>{categoryData.title} - Progressive Media</title>
        <meta name="description" content={categoryData.description} />
        <meta name="keywords" content={`${category}, berita ${category}, ${category} indonesia, progressive media`} />
        <link rel="canonical" href={`https://promedia.id/kategori/${category}`} />

        {/* Open Graph */}
        <meta property="og:title" content={`${categoryData.title} - Progressive Media`} />
        <meta property="og:description" content={categoryData.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://promedia.id/kategori/${category}`} />
        <meta property="og:site_name" content="Progressive Media" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@promedia_id" />
        <meta name="twitter:title" content={`${categoryData.title} - Progressive Media`} />
        <meta name="twitter:description" content={categoryData.description} />
      </Helmet>

      <Header />

      <CategoryWrapper>
        <CategoryHeader>
          <CategoryTitle>{categoryData.title}</CategoryTitle>
          <CategoryDescription>{categoryData.description}</CategoryDescription>
        </CategoryHeader>

        {articles.length > 0 ? (
          <ArticleGrid>
            {articles.map(article => (
              <ArticleCard
                key={article.id}
                article={article}
              />
            ))}
          </ArticleGrid>
        ) : (
          <EmptyState>
            <h2>Belum Ada Artikel</h2>
            <p>Maaf, belum ada artikel dalam kategori "{category}" saat ini.</p>
            <p>Silakan kembali lagi nanti atau coba kategori lainnya.</p>
          </EmptyState>
        )}
      </CategoryWrapper>

      <Footer />
    </CategoryContainer>
  );
};

export default CategoryPage;