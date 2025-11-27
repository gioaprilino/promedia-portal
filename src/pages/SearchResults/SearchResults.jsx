import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import { Search, Filter, Calendar, ChevronDown } from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ArticleCard from '../../components/Article/ArticleCard';
import LoadingSpinner from '../../components/UI/LoadingSpinner/LoadingSpinner';
import theme from '../../styles/theme';

const SearchResultsContainer = styled.div`
  min-height: 100vh;
  background: ${theme.colors.background.primary};
`;

const SearchResultsWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing[8]} ${theme.spacing[4]};

  @media (min-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing[8]} ${theme.spacing[8]};
  }
`;

const SearchHeader = styled.header`
  margin-bottom: ${theme.spacing[8]};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[6]};
  }
`;

const SearchTitle = styled.h1`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes['2xl']};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${theme.fontSizes.xl};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.lg};
  }
`;

const SearchQuery = styled.span`
  color: ${theme.colors.primary};
  font-weight: ${theme.fontWeights.semibold};
`;

const SearchStats = styled.p`
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.text.secondary};
  margin-bottom: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.base};
  }
`;

const SearchFilters = styled.div`
  display: flex;
  gap: ${theme.spacing[3]};
  margin-bottom: ${theme.spacing[6]};
  flex-wrap: wrap;

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[4]};
    gap: ${theme.spacing[2]};
  }
`;

const FilterSelect = styled.select`
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  transition: ${theme.transitions.base};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
    padding: ${theme.spacing[2]};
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

const LoadMoreButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing[2]};
  margin: ${theme.spacing[8]} auto 0;
  padding: ${theme.spacing[3]} ${theme.spacing[6]};
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semibold};
  cursor: pointer;
  transition: ${theme.transitions.base};

  &:hover {
    background: ${theme.colors.primaryDark};
    transform: translateY(-2px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[4]};
    font-size: ${theme.fontSizes.xs};
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${theme.spacing[12]} ${theme.spacing[4]};
  color: ${theme.colors.text.tertiary};

  .search-icon {
    font-size: 64px;
    margin-bottom: ${theme.spacing[4]};
    opacity: 0.5;
  }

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

    h2 {
      font-size: ${theme.fontSizes.lg};
    }
  }
`;

// Sample search results
const generateSearchResults = (query, category = '', date = '') => {
  const allArticles = [
    {
      id: 1,
      title: 'Beasiswa Pemerintah Indonesia 2024 Dibuka',
      excerpt: 'Pemerintah kembali membuka pendaftaran beasiswa untuk tahun 2024. Pelajari persyaratan dan cara pendaftarannya.',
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
      title: 'Tips Menulis Essay Beasiswa yang Menarik',
      excerpt: 'Pelajari cara menulis essay beasiswa yang menarik dan memikat perhatian pemberi beasiswa.',
      category: 'Mahasiswa',
      subcategory: 'Tips Karir',
      author: 'Maya Sari',
      date: '2024-11-25',
      readTime: '6 menit',
      image: '/images/articles/essay-tips.jpg'
    },
    {
      id: 4,
      title: 'Panduan Lengkap Pemilihan BEM 2024',
      excerpt: 'Simak panduan lengkap untuk mengikuti pemilihan BEM di kampus Anda tahun 2024.',
      category: 'Organisasi',
      subcategory: 'BEM Updates',
      author: 'Rizky Ahmad',
      date: '2024-11-24',
      readTime: '4 menit',
      image: '/images/articles/bem-election.jpg'
    },
    {
      id: 5,
      title: 'Festival Budaya Kampus 2024',
      excerpt: 'Informasi lengkap mengenai festival budaya kampus yang akan diselenggarakan di berbagai universitas.',
      category: 'Event',
      subcategory: 'Cultural Events',
      author: 'Prof. Dr. Budi Santoso',
      date: '2024-11-23',
      readTime: '8 menit',
      image: '/images/articles/culture-fest.jpg'
    }
  ];

  // Filter by query
  let filtered = allArticles.filter(article =>
    article.title.toLowerCase().includes(query.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  // Filter by category
  if (category) {
    filtered = filtered.filter(article =>
      article.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Simulate pagination
  return filtered.slice(0, 8);
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const date = searchParams.get('date') || '';

  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState([]);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    const performSearch = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        const searchResults = generateSearchResults(query, category, date);
        setResults(searchResults);
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      performSearch();
    } else {
      setLoading(false);
    }
  }, [query, category, date]);

  const handleLoadMore = async () => {
    setLoadingMore(true);
    try {
      // Simulate loading more results
      await new Promise(resolve => setTimeout(resolve, 1000));
      // In real app, load more results from API
    } catch (error) {
      console.error('Load more failed:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  if (!query) {
    return (
      <SearchResultsContainer>
        <Header />
        <SearchResultsWrapper>
          <EmptyState>
            <Search size={64} className="search-icon" />
            <h2>Masukkan Kata Kunci Pencarian</h2>
            <p>Silakan masukkan kata kunci untuk mencari berita atau artikel yang Anda inginkan.</p>
          </EmptyState>
        </SearchResultsWrapper>
        <Footer />
      </SearchResultsContainer>
    );
  }

  if (loading) {
    return (
      <SearchResultsContainer>
        <Helmet>
          <title>Mencari "{query}" - Progressive Media</title>
          <meta name="robots" content="noindex,nofollow" />
        </Helmet>
        <Header />
        <SearchResultsWrapper>
          <LoadingSpinner variant="dots" text="Mencari artikel..." fullScreen />
        </SearchResultsWrapper>
        <Footer />
      </SearchResultsContainer>
    );
  }

  return (
    <SearchResultsContainer>
      <Helmet>
        <title>Hasil Pencarian "{query}" - Progressive Media</title>
        <meta name="description" content={`Hasil pencarian untuk "${query}" di Progressive Media - Portal berita pendidikan Indonesia.`} />
        <meta name="robots" content="noindex,nofollow" />

        {/* Open Graph */}
        <meta property="og:title" content={`Hasil Pencarian "${query}" - Progressive Media`} />
        <meta property="og:description" content={`Hasil pencarian untuk "${query}" di Progressive Media`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://promedia.id/pencarian?q=${encodeURIComponent(query)}`} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@promedia_id" />
        <meta name="twitter:title" content={`Hasil Pencarian "${query}" - Progressive Media`} />
        <meta name="twitter:description" content={`Hasil pencarian untuk "${query}" di Progressive Media`} />
      </Helmet>

      <Header />

      <SearchResultsWrapper>
        <SearchHeader>
          <SearchTitle>
            Hasil Pencarian untuk: <SearchQuery>"{query}"</SearchQuery>
          </SearchTitle>

          {results.length > 0 && (
            <SearchStats>
              Ditemukan {results.length} hasil
              {category && ` dalam kategori "${category}"`}
              {date && ` dalam ${date === 'today' ? '24 jam' : date === 'week' ? '7 hari' : '30 hari'} terakhir`}
            </SearchStats>
          )}

          <SearchFilters>
            <FilterSelect value={category} onChange={(e) => {
              const newParams = new URLSearchParams(searchParams);
              if (e.target.value) {
                newParams.set('category', e.target.value);
              } else {
                newParams.delete('category');
              }
              window.location.search = newParams.toString();
            }}>
              <option value="">Semua Kategori</option>
              <option value="kampus">Kampus</option>
              <option value="organisasi">Organisasi</option>
              <option value="mahasiswa">Mahasiswa</option>
              <option value="event">Event</option>
              <option value="opini">Opini</option>
              <option value="beasiswa">Beasiswa</option>
            </FilterSelect>

            <FilterSelect value={date} onChange={(e) => {
              const newParams = new URLSearchParams(searchParams);
              if (e.target.value) {
                newParams.set('date', e.target.value);
              } else {
                newParams.delete('date');
              }
              window.location.search = newParams.toString();
            }}>
              <option value="">Semua Waktu</option>
              <option value="today">Hari Ini</option>
              <option value="week">Minggu Ini</option>
              <option value="month">Bulan Ini</option>
              <option value="year">Tahun Ini</option>
            </FilterSelect>
          </SearchFilters>
        </SearchHeader>

        {results.length > 0 ? (
          <>
            <ArticleGrid>
              {results.map(article => (
                <ArticleCard
                  key={article.id}
                  article={article}
                />
              ))}
            </ArticleGrid>

            {results.length >= 8 && (
              <LoadMoreButton
                onClick={handleLoadMore}
                disabled={loadingMore}
              >
                {loadingMore ? 'Memuat...' : 'Muat Lebih Banyak'}
              </LoadMoreButton>
            )}
          </>
        ) : (
          <EmptyState>
            <Search size={64} className="search-icon" />
            <h2>Tidak Ada Hasil</h2>
            <p>
              Tidak ditemukan hasil untuk pencarian <strong>"{query}"</strong>.
              <br />
              Coba gunakan kata kunci yang berbeda atau periksa ejaan Anda.
            </p>
          </EmptyState>
        )}
      </SearchResultsWrapper>

      <Footer />
    </SearchResultsContainer>
  );
};

export default SearchResults;