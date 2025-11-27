import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  MessageCircle,
  Share2,
  Bookmark,
  Eye,
  Tag,
  ExternalLink,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Whatsapp,
  Mail
} from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import SocialShare from '../../components/Social/SocialShare';
import CommentSection from '../../components/Comments/CommentSection';
import LoadingSpinner from '../../components/UI/LoadingSpinner/LoadingSpinner';
import theme from '../../styles/theme';

const ArticleDetailContainer = styled.article`
  min-height: 100vh;
  background: ${theme.colors.background.primary};
`;

const ArticleWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing[8]} ${theme.spacing[4]};
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: ${theme.spacing[8]};

  @media (max-width: ${theme.breakpoints.xl}) {
    gap: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing[6]};
    padding: ${theme.spacing[6]} ${theme.spacing[4]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[4]};
    padding: ${theme.spacing[4]} ${theme.spacing[3]};
  }
`;

const ArticleContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[6]};
`;

const BackNavigation = styled.nav`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  margin-bottom: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[3]};
  }
`;

const BackLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  color: ${theme.colors.text.secondary};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  text-decoration: none;
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  border-radius: ${theme.borderRadius.base};
  transition: ${theme.transitions.base};

  &:hover {
    background: ${theme.colors.background.secondary};
    color: ${theme.colors.primary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs];
    padding: ${theme.spacing[2]};
  }
`;

const ArticleHeader = styled.header`
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing[6]};
  box-shadow: ${theme.shadows.sm};
  border: 1px solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[4]};
  }
`;

const ArticleBreadcrumb = styled.nav`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  margin-bottom: ${theme.spacing[4]};
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};
  flex-wrap: wrap;

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[3]};
  }
`;

const BreadcrumbLink = styled(Link)`
  color: ${theme.colors.text.tertiary};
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
`;

const BreadcrumbSeparator = styled.span`
  color: ${theme.colors.text.light};
`;

const CategoryBadges = styled.div`
  display: flex;
  gap: ${theme.spacing[2]};
  flex-wrap: wrap;
  margin-bottom: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[3]};
  }
`;

const CategoryBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  background: ${props => theme.colors.categories[props.category] || theme.colors.primary};
  color: ${theme.colors.white};
  padding: ${theme.spacing[1]} ${theme.spacing[3]};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.semibold};
  text-transform: uppercase;
  letter-spacing: 0.025em;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
  }
`;

const ArticleTitle = styled.h1`
  font-size: ${theme.fontSizes['3xl']};
  font-weight: ${theme.fontWeights.bold};
  line-height: ${theme.lineHeights.tight};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.lg}) {
    font-size: ${theme.fontSizes['2xl']};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${theme.fontSizes.xl};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.lg};
    margin-bottom: ${theme.spacing[3]};
  }
`;

const ArticleMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[4]};
  padding-bottom: ${theme.spacing[4]};
  border-bottom: 1px solid ${theme.colors.border.light};
  flex-wrap: wrap;

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[3]};
    padding-bottom: ${theme.spacing[3]};
    flex-direction: column;
    align-items: flex-start;
  }
`;

const AuthorSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[2]};
  }
`;

const AuthorAvatar = styled.img`
  width: 48px;
  height: 48px;
  border-radius: ${theme.borderRadius.full};
  border: 2px solid ${theme.colors.border.primary};
  object-fit: cover;

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 40px;
    height: 40px;
  }
`;

const AuthorInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[1]};
`;

const AuthorName = styled.span`
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.text.primary};
  font-size: ${theme.fontSizes.sm};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

const AuthorRole = styled.span`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
  }
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.secondary};

  svg {
    width: 16px;
    height: 16px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};

    svg {
      width: 14px;
      height: 14px;
    }
  }
`;

const ArticleImageContainer = styled.div`
  margin-bottom: ${theme.spacing[6]};
  border-radius: ${theme.borderRadius.lg};
  overflow: hidden;
  box-shadow: ${theme.shadows.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[4]};
  }
`;

const ArticleImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

const ImageCaption = styled.figcaption`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.tertiary};
  line-height: ${theme.lineHeights.snug};
  margin-top: ${theme.spacing[3]};
  font-style: italic;
  text-align: center;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
    margin-top: ${theme.spacing[2]};
  }
`;

const ArticleActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  margin-bottom: ${theme.spacing[6]};
  padding: ${theme.spacing[4]};
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.borderRadius.md};
  flex-wrap: wrap;

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[4]};
    padding: ${theme.spacing[3]};
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  background: ${props => props.active ? theme.colors.primary : theme.colors.white};
  color: ${props => props.active ? theme.colors.white : theme.colors.text.secondary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  cursor: pointer;
  transition: ${theme.transitions.base};

  &:hover {
    background: ${props => props.active ? theme.colors.primaryDark : theme.colors.background.tertiary};
    border-color: ${props => props.active ? theme.colors.primaryDark : theme.colors.border.secondary};
    color: ${props => props.active ? theme.colors.white : theme.colors.text.primary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
    padding: ${theme.spacing[2]};
  }
`;

const ViewCount = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.tertiary};
  margin-left: auto;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
    margin-left: 0;
    margin-top: ${theme.spacing[2]};
  }
`;

const ArticleBody = styled.div`
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing[8]};
  box-shadow: ${theme.shadows.sm};
  border: 1px solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.lg}) {
    padding: ${theme.spacing[6]};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing[5]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[4]};
  }
`;

const ArticleText = styled.div`
  font-size: ${theme.fontSizes.lg};
  line-height: ${theme.lineHeights.relaxed};
  color: ${theme.colors.text.secondary};

  h1, h2, h3, h4, h5, h6 {
    color: ${theme.colors.text.primary};
    margin-top: ${theme.spacing[6]};
    margin-bottom: ${theme.spacing[3]};
  }

  h1 { font-size: ${theme.fontSizes.xl}; }
  h2 { font-size: ${theme.fontSizes.lg}; }
  h3 { font-size: ${theme.fontSizes.base}; }

  p {
    margin-bottom: ${theme.spacing[4]};
  }

  blockquote {
    border-left: 4px solid ${theme.colors.primary};
    padding-left: ${theme.spacing[4]};
    margin: ${theme.spacing[4]} 0;
    font-style: italic;
    color: ${theme.colors.text.tertiary};
  }

  ul, ol {
    margin-bottom: ${theme.spacing[4]};
    padding-left: ${theme.spacing[6]};
  }

  li {
    margin-bottom: ${theme.spacing[2]};
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: ${theme.borderRadius.md};
    margin: ${theme.spacing[4]} 0;
  }

  code {
    background: ${theme.colors.gray[100]};
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
    border-radius: ${theme.borderRadius.sm};
    font-family: ${theme.fonts.monospace};
    font-size: ${theme.fontSizes.sm};
  }

  pre {
    background: ${theme.colors.gray[800]};
    color: ${theme.colors.white};
    padding: ${theme.spacing[4]};
    border-radius: ${theme.borderRadius.md};
    overflow-x: auto;
    margin: ${theme.spacing[4]} 0;
  }

  a {
    color: ${theme.colors.primary};
    text-decoration: underline;

    &:hover {
      color: ${theme.colors.primaryDark};
    }
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: ${theme.spacing[4]} 0;
  }

  th, td {
    padding: ${theme.spacing[3]};
    text-align: left;
    border-bottom: 1px solid ${theme.colors.border.primary};
  }

  th {
    background: ${theme.colors.background.secondary};
    font-weight: ${theme.fontWeights.semibold};
  }

  @media (max-width: ${theme.breakpoints.md}) {
    font-size: ${theme.fontSizes.base};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.sm};
  }
`;

const ArticleTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing[2]};
  margin-top: ${theme.spacing[6]};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-top: ${theme.spacing[4]};
  }
`;

const TagItem = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  padding: ${theme.spacing[1]} ${theme.spacing[3]};
  background: ${theme.colors.background.secondary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.secondary};
  text-decoration: none;
  transition: ${theme.transitions.base};

  &:hover {
    background: ${theme.colors.primary};
    color: ${theme.colors.white};
    border-color: ${theme.colors.primary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
  }
`;

const ArticleSidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[6]};

  @media (max-width: ${theme.breakpoints.lg}) {
    gap: ${theme.spacing[4]};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[4]};
  }
`;

const RelatedArticlesSection = styled.section`
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing[5]};
  box-shadow: ${theme.shadows.sm};
  border: 1px solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[4]};
  }
`;

const SectionTitle = styled.h2`
  font-size: ${theme.fontSizes.xl};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.lg};
    margin-bottom: ${theme.spacing[3]};
  }
`;

const RelatedArticle = styled.article`
  padding: ${theme.spacing[3]} 0;
  border-bottom: 1px solid ${theme.colors.border.light};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} 0;
  }
`;

const RelatedArticleLink = styled(Link)`
  color: ${theme.colors.text.primary};
  text-decoration: none;
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  line-height: ${theme.lineHeights.snug};
  display: block;
  transition: ${theme.transitions.base};

  &:hover {
    color: ${theme.colors.primary};
    text-decoration: underline;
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

const RelatedArticleMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  margin-top: ${theme.spacing[2]};
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
    margin-top: ${theme.spacing[1]};
  }
`;

// Sample data
const sampleArticle = {
  id: '1',
  slug: 'beasiswa-pemerintah-indonesia-2024-panduan-lengkap',
  title: 'Beasiswa Pemerintah Indonesia 2024: Panduan Lengkap Pendaftaran dan Tips Sukses',
  excerpt: 'Informasi lengkap mengenai beasiswa pemerintah Indonesia untuk tahun 2024, termasuk persyaratan, jadwal, dan tips pendaftaran.',
  content: `
    <h2>Apa Itu Beasiswa Pemerintah Indonesia?</h2>
    <p>Beasiswa Pemerintah Indonesia (BPI) merupakan program beasiswa yang diselenggarakan oleh Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi (Kemendikbudristek) untuk mendukung pendidikan tinggi di Indonesia.</p>

    <h2>Jenis Beasiswa yang Tersedia</h2>
    <p>Program BPI mencakup berbagai jenis beasiswa:</p>
    <ul>
      <li>Beasiswa Prestasi</li>
      <li>Beasiswa Pemerataan Kesempatan Belajar</li>
      <li>Beasiswa Afirmasi</li>
      <li>Beasiswa Penelitian</li>
    </ul>

    <h2>Persyaratan Umum</h2>
    <p>Berikut adalah persyaratan umum untuk pendaftar beasiswa pemerintah:</p>
    <ol>
      <li>Warga Negara Indonesia</li>
      <li>Lulusan SMA/SMK/MA atau sederajat</li>
      <li>Usia maksimal 21 tahun</li>
      <li>Memiliki nilai akademik yang memuaskan</li>
      <li>Tidak sedang menerima beasiswa lain</li>
    </ol>

    <h2>Tips Sukses Mendapatkan Beasiswa</h2>
    <blockquote>
      "Kunci sukses mendapatkan beasiswa adalah persiapan yang matang dan dokumentasi yang lengkap."
    </blockquote>
    <p>Berikut beberapa tips yang bisa membantu Anda:</p>
    <ul>
      <li>Persiapkan dokumen sejak dini</li>
      <li>Maintain nilai akademik yang baik</li>
      <li>Ikuti kegiatan ekstrakurikuler yang relevan</li>
      <li>Tulis essay yang menarik dan autentik</li>
      <li>Siapkan diri untuk wawancara</li>
    </ul>

    <h2>Jadwal Pendaftaran</h2>
    <p>Pendaftaran Beasiswa Pemerintah Indonesia 2024 dibuka dalam beberapa gelombang:</p>
    <table>
      <thead>
        <tr>
          <th>Gelombang</th>
          <th>Waktu Pendaftaran</th>
          <th>Pengumuman</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Gelombang 1</td>
          <td>Januari - Maret 2024</td>
          <td>April 2024</td>
        </tr>
        <tr>
          <td>Gelombang 2</td>
          <td>Juni - Agustus 2024</td>
          <td>September 2024</td>
        </tr>
      </tbody>
    </table>
  `,
  category: 'Mahasiswa',
  subcategory: 'Beasiswa',
  author: {
    name: 'Dr. Sarah Wijaya',
    avatar: '/images/authors/sarah-wijaya.jpg',
    role: 'Editor Pendidikan'
  },
  publishedAt: '2024-11-27',
  readTime: '10 menit baca',
  image: '/images/articles/beasiswa-2024.jpg',
  imageCaption: 'Mahasiswa menerima beasiswa pemerintah Indonesia',
  views: '15,234',
  comments: 45,
  tags: ['beasiswa', 'pemerintah', 'pendidikan', 'mahasiswa', 'tips'],
  featured: true,
  trending: true
};

const relatedArticles = [
  {
    id: 2,
    title: 'Tips Menulis Essay Beasiswa yang Menarik',
    date: '2024-11-20',
    category: 'Tips',
    slug: 'tips-menulis-essay-beasiswa'
  },
  {
    id: 3,
    title: 'Menghadapi Wawancara Beasiswa dengan Percaya Diri',
    date: '2024-11-18',
    category: 'Tips',
    slug: 'wawancara-beasiswa-percaya-diri'
  },
  {
    id: 4,
    title: 'Dokumen Penting untuk Pendaftaran Beasiswa',
    date: '2024-11-15',
    category: 'Mahasiswa',
    slug: 'dokumen-penting-beasiswa'
  }
];

const ArticleDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    // Simulate loading article data
    const loadArticle = async () => {
      setLoading(true);

      try {
        // In real app, fetch from API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setArticle(sampleArticle);
      } catch (error) {
        console.error('Failed to load article:', error);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [slug]);

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article?.title,
          text: article?.excerpt,
          url: window.location.href
        });
        setShared(true);
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      setShared(true);
    }
  };

  if (loading) {
    return (
      <ArticleDetailContainer>
        <Header />
        <div style={{ display: 'flex', justifyContent: 'center', padding: theme.spacing[8] }}>
          <LoadingSpinner size="large" text="Memuat artikel..." />
        </div>
        <Footer />
      </ArticleDetailContainer>
    );
  }

  if (!article) {
    return (
      <ArticleDetailContainer>
        <Header />
        <div style={{ textAlign: 'center', padding: theme.spacing[8] }}>
          <h1>Artikel Tidak Ditemukan</h1>
          <p>Maaf, artikel yang Anda cari tidak ditemukan.</p>
          <BackLink to="/">
            <ArrowLeft size={16} />
            Kembali ke Beranda
          </BackLink>
        </div>
        <Footer />
      </ArticleDetailContainer>
    );
  }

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
    <ArticleDetailContainer>
      <Helmet>
        <title>{article.title} - Progressive Media</title>
        <meta name="description" content={article.excerpt} />
        <meta name="keywords" content={article.tags.join(', ')} />
        <link rel="canonical" href={`https://promedia.id/artikel/${article.slug}`} />

        {/* Open Graph */}
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://promedia.id/artikel/${article.slug}`} />
        <meta property="og:image" content={`https://promedia.id${article.image}`} />
        <meta property="og:site_name" content="Progressive Media" />
        <meta property="article:section" content={article.category} />
        <meta property="article:tag" content={article.tags.join(', ')} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@promedia_id" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt} />
        <meta name="twitter:image" content={`https://promedia.id${article.image}`} />

        {/* Article Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "headline": article.title,
            "description": article.excerpt,
            "image": `https://promedia.id${article.image}`,
            "datePublished": new Date(article.publishedAt).toISOString(),
            "dateModified": new Date(article.publishedAt).toISOString(),
            "author": {
              "@type": "Person",
              "name": article.author.name
            },
            "publisher": {
              "@type": "Organization",
              "name": "Progressive Media",
              "logo": {
                "@type": "ImageObject",
                "url": "https://promedia.id/logo.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://promedia.id/artikel/${article.slug}`
            }
          })}
        </script>
      </Helmet>

      <Header />

      <ArticleWrapper>
        <ArticleContent>
          <BackNavigation aria-label="Navigasi kembali">
            <BackLink to="/">
              <ArrowLeft size={16} />
              Kembali ke Beranda
            </BackLink>
          </BackNavigation>

          <ArticleHeader>
            <ArticleBreadcrumb aria-label="Breadcrumb navigasi">
              <BreadcrumbLink to="/">Beranda</BreadcrumbLink>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbLink to={`/kategori/${article.category.toLowerCase()}`}>
                {article.category}
              </BreadcrumbLink>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <span>{article.subcategory}</span>
            </ArticleBreadcrumb>

            <CategoryBadges>
              <CategoryBadge category={article.category.toLowerCase()}>
                {article.category}
              </CategoryBadge>
              {article.trending && (
                <CategoryBadge category="event">
                  <TrendingUp size={12} />
                  Trending
                </CategoryBadge>
              )}
            </CategoryBadges>

            <ArticleTitle>{article.title}</ArticleTitle>

            <ArticleMeta>
              <AuthorSection>
                <AuthorAvatar
                  src={article.author.avatar}
                  alt={article.author.name}
                />
                <AuthorInfo>
                  <AuthorName>{article.author.name}</AuthorName>
                  <AuthorRole>{article.author.role}</AuthorRole>
                </AuthorInfo>
              </AuthorSection>

              <MetaItem>
                <Calendar size={16} />
                {formatDate(article.publishedAt)}
              </MetaItem>

              <MetaItem>
                <Clock size={16} />
                {article.readTime}
              </MetaItem>
            </ArticleMeta>
          </ArticleHeader>

          <ArticleImageContainer>
            <ArticleImage
              src={article.image}
              alt={article.title}
              loading="lazy"
            />
            <ImageCaption>{article.imageCaption}</ImageCaption>
          </ArticleImageContainer>

          <ArticleActions>
            <ActionButton
              active={bookmarked}
              onClick={handleBookmark}
              aria-label={bookmarked ? 'Hapus dari bookmark' : 'Tambah ke bookmark'}
            >
              <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
              {bookmarked ? 'Ditandai' : 'Bookmark'}
            </ActionButton>

            <ActionButton
              onClick={handleShare}
              aria-label="Bagikan artikel"
            >
              <Share2 size={16} />
              {shared ? 'Tersalin!' : 'Bagikan'}
            </ActionButton>

            <ViewCount>
              <Eye size={16} />
              {article.views} views
            </ViewCount>
          </ArticleActions>

          <ArticleBody>
            <ArticleText dangerouslySetInnerHTML={{ __html: article.content }} />

            <ArticleTags>
              {article.tags.map((tag) => (
                <TagItem key={tag} to={`/tag/${tag}`}>
                  <Tag size={12} />
                  {tag}
                </TagItem>
              ))}
            </ArticleTags>
          </ArticleBody>

          <SocialShare
            url={window.location.href}
            title={article.title}
            description={article.excerpt}
          />

          <CommentSection articleId={article.id} comments={article.comments} />
        </ArticleContent>

        <ArticleSidebar>
          <RelatedArticlesSection>
            <SectionTitle>Artikel Terkait</SectionTitle>
            {relatedArticles.map((relatedArticle) => (
              <RelatedArticle key={relatedArticle.id}>
                <RelatedArticleLink to={`/artikel/${relatedArticle.slug}`}>
                  {relatedArticle.title}
                </RelatedArticleLink>
                <RelatedArticleMeta>
                  <span>{relatedArticle.category}</span>
                  <span>•</span>
                  <span>{formatDate(relatedArticle.date)}</span>
                </RelatedArticleMeta>
              </RelatedArticle>
            ))}
          </RelatedArticlesSection>

          {/* Additional sidebar content can be added here */}
        </ArticleSidebar>
      </ArticleWrapper>

      <Footer />
    </ArticleDetailContainer>
  );
};

export default ArticleDetail;