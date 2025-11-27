import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Homepage from './pages/Homepage/Homepage';
import ArticleDetail from './pages/ArticleDetail/ArticleDetail';
import CategoryPage from './pages/CategoryPage/CategoryPage';
import SearchResults from './pages/SearchResults/SearchResults';
import AboutPage from './pages/AboutPage/AboutPage';
import ContactPage from './pages/ContactPage/ContactPage';
import LoadingSpinner from './components/UI/LoadingSpinner/LoadingSpinner';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <Helmet>
          <title>Progressive Media - Portal Berita Pendidikan Indonesia</title>
          <meta name="description" content="Progressive dan Penuh Fakta - Portal berita kampus, organisasi mahasiswa, dan pendidikan Indonesia" />
          <meta name="keywords" content="berita kampus, pendidikan indonesia, organisasi mahasiswa, beasiswa, kompetisi" />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Progressive Media" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@promedia_id" />
        </Helmet>

        <Header />

        <main id="main-content" role="main">
          <React.Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/artikel/:slug" element={<ArticleDetail />} />
              <Route path="/kategori/:category" element={<CategoryPage />} />
              <Route path="/pencarian" element={<SearchResults />} />
              <Route path="/tentang" element={<AboutPage />} />
              <Route path="/kontak" element={<ContactPage />} />
            </Routes>
          </React.Suspense>
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;