import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Search, X, Clock, TrendingUp, Filter, ChevronDown } from 'lucide-react';
import theme from '../../styles/theme';

const SearchContainer = styled.div`
  width: 100%;
  position: relative;
`;

const SearchForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
`;

const SearchInputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  background: ${theme.colors.background.primary};
  border: 2px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.lg};
  transition: ${theme.transitions.base};

  &:focus-within {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }
`;

const SearchIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 ${theme.spacing[4]};
  color: ${theme.colors.text.tertiary};
  pointer-events: none;

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: 0 ${theme.spacing[3]};
  }
`;

const SearchInput = styled.input`
  flex: 1;
  padding: ${theme.spacing[4]} 0;
  border: none;
  background: transparent;
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.text.primary};
  outline: none;
  font-weight: ${theme.fontWeights.medium};

  &::placeholder {
    color: ${theme.colors.text.light};
    font-weight: ${theme.fontWeights.normal};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.base};
    padding: ${theme.spacing[3]} 0;
  }
`;

const SearchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  border-radius: 0 ${theme.borderRadius.lg} ${theme.borderRadius.lg} 0;
  font-weight: ${theme.fontWeights.semibold};
  cursor: pointer;
  transition: ${theme.transitions.base};
  min-width: 80px;

  &:hover:not(:disabled) {
    background: ${theme.colors.primaryDark};
  }

  &:disabled {
    background: ${theme.colors.gray[400]};
    cursor: not-allowed;
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    min-width: 70px;
    font-size: ${theme.fontSizes.sm};
  }
`;

const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: ${theme.spacing[2]};
  right: ${theme.spacing[2]};
  width: 36px;
  height: 36px;
  background: ${theme.colors.background.secondary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.full};
  color: ${theme.colors.text.tertiary};
  cursor: pointer;
  transition: ${theme.transitions.base};
  z-index: ${theme.zIndex.docked};

  &:hover {
    background: ${theme.colors.background.tertiary};
    color: ${theme.colors.text.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

const SearchFilters = styled.div`
  display: flex;
  gap: ${theme.spacing[3]};
  flex-wrap: wrap;
  align-items: center;
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  background: ${theme.colors.background.secondary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  transition: ${theme.transitions.base};

  &:hover {
    background: ${theme.colors.background.tertiary};
    border-color: ${theme.colors.border.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

const CategoryFilter = styled.select`
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  background: ${theme.colors.background.secondary};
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

  option {
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
  }
`;

const DateFilter = styled.select`
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  background: ${theme.colors.background.secondary};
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

  option {
    background: ${theme.colors.background.primary};
    color: ${theme.colors.text.primary};
  }
`;

const SuggestionsContainer = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.xl};
  margin-top: ${theme.spacing[2]};
  max-height: 400px;
  overflow-y: auto;
  z-index: ${theme.zIndex.dropdown};
`;

const SuggestionsHeader = styled.div`
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  border-bottom: 1px solid ${theme.colors.border.primary};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const SuggestionsTitle = styled.h3`
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.text.primary};
  margin: 0;
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
`;

const SuggestionsList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const SuggestionItem = styled.li`
  border-bottom: 1px solid ${theme.colors.border.light};

  &:last-child {
    border-bottom: none;
  }
`;

const SuggestionButton = styled.button`
  width: 100%;
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  transition: ${theme.transitions.base};
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};

  &:hover {
    background: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: -2px;
  }
`;

const SuggestionContent = styled.div`
  flex: 1;
`;

const SuggestionTitle = styled.div`
  font-size: ${theme.fontSizes.base};
  font-weight: ${theme.fontWeights.medium};
  color: ${theme.colors.text.primary};
  margin-bottom: ${theme.spacing[1]};
`;

const SuggestionMeta = styled.div`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
`;

const SuggestionIcon = styled.div`
  color: ${theme.colors.text.tertiary};
  flex-shrink: 0;
`;

const RecentSearches = styled.div`
  padding: ${theme.spacing[4]};
`;

const RecentSearchesTitle = styled.h4`
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.text.tertiary};
  text-transform: uppercase;
  letter-spacing: 0.025em;
  margin: 0 0 ${theme.spacing[3]} 0;
`;

const RecentSearchList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[2]};
`;

const RecentSearchItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
`;

const RecentSearchButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]};
  background: ${theme.colors.background.secondary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  transition: ${theme.transitions.base};
  flex: 1;

  &:hover {
    background: ${theme.colors.background.tertiary};
    border-color: ${theme.colors.border.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

const RemoveRecentButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing[2]};
  background: none;
  border: none;
  color: ${theme.colors.text.tertiary};
  cursor: pointer;
  transition: ${theme.transitions.base};
  border-radius: ${theme.borderRadius.base};

  &:hover {
    color: ${theme.colors.error};
    background: rgba(239, 68, 68, 0.1);
  }

  &:focus {
    outline: 2px solid ${theme.colors.error};
    outline-offset: 2px;
  }
`;

const NoResults = styled.div`
  padding: ${theme.spacing[8]} ${theme.spacing[4]};
  text-align: center;
  color: ${theme.colors.text.tertiary};
`;

const NoResultsText = styled.p`
  font-size: ${theme.fontSizes.base};
  margin: 0;
`;

// Sample data
const searchSuggestions = [
  {
    id: 1,
    title: 'Beasiswa Pendidikan Indonesia 2024',
    category: 'Mahasiswa',
    date: '2 jam yang lalu',
    url: '/artikel/beasiswa-pendidikan-indonesia-2024',
    type: 'article'
  },
  {
    id: 2,
    title: 'Transformasi Digital di Kampus Indonesia',
    category: 'Kampus',
    date: '5 jam yang lalu',
    url: '/artikel/transformasi-digital-kampus-indonesia',
    type: 'article'
  },
  {
    id: 3,
    title: 'Pemilihan Ketua BEM 2024: Panduan Lengkap',
    category: 'Organisasi',
    date: '1 hari yang lalu',
    url: '/artikel/pemilihan-ketua-bem-2024',
    type: 'article'
  },
  {
    id: 4,
    title: 'Tips Menulis Skripsi yang Baik dan Benar',
    category: 'Mahasiswa',
    date: '2 hari yang lalu',
    url: '/artikel/tips-menulis-skripsi',
    type: 'article'
  },
  {
    id: 5,
    title: 'Festival Budaya Kampus 2024',
    category: 'Event',
    date: '3 hari yang lalu',
    url: '/artikel/festival-budaya-kampus-2024',
    type: 'event'
  }
];

const categories = [
  { value: '', label: 'Semua Kategori' },
  { value: 'kampus', label: 'Kampus' },
  { value: 'organisasi', label: 'Organisasi' },
  { value: 'mahasiswa', label: 'Mahasiswa' },
  { value: 'event', label: 'Event' },
  { value: 'opini', label: 'Opini' },
  { value: 'beasiswa', label: 'Beasiswa' }
];

const dateFilters = [
  { value: '', label: 'Semua Waktu' },
  { value: 'today', label: 'Hari Ini' },
  { value: 'week', label: 'Minggu Ini' },
  { value: 'month', label: 'Bulan Ini' },
  { value: 'year', label: 'Tahun Ini' }
];

const SearchBar = ({ onClose, autoFocus = false }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  // Focus input when component mounts if autoFocus is true
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // Load recent searches from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('promedia-recent-searches');
      if (saved) {
        const parsed = JSON.parse(saved);
        setRecentSearches(parsed.slice(0, 5)); // Keep only last 5
      }
    } catch (error) {
      console.warn('Failed to load recent searches:', error);
    }
  }, []);

  // Show suggestions when query changes
  useEffect(() => {
    if (query.length >= 2) {
      setShowSuggestions(true);
    } else if (query.length === 0 && recentSearches.length > 0) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [query, recentSearches.length]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setShowSuggestions(false);

    // Add to recent searches
    const newRecentSearches = [
      { query, timestamp: Date.now() },
      ...recentSearches.filter(s => s.query !== query)
    ].slice(0, 5);

    try {
      localStorage.setItem('promedia-recent-searches', JSON.stringify(newRecentSearches));
      setRecentSearches(newRecentSearches);
    } catch (error) {
      console.warn('Failed to save recent searches:', error);
    }

    // Navigate to search results
    const searchParams = new URLSearchParams({
      q: query.trim(),
      ...(category && { category }),
      ...(dateFilter && { date: dateFilter })
    });

    navigate(`/pencarian?${searchParams.toString()}`);
    setIsSearching(false);

    if (onClose) {
      onClose();
    }
  };

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.title);
    setShowSuggestions(false);

    const searchParams = new URLSearchParams({
      q: suggestion.title.trim(),
      category: suggestion.category.toLowerCase()
    });

    navigate(`/pencarian?${searchParams.toString()}`);
    if (onClose) {
      onClose();
    }
  };

  const handleRecentSearchClick = (search) => {
    setQuery(search.query);
    setShowSuggestions(false);

    const searchParams = new URLSearchParams({
      q: search.query.trim()
    });

    navigate(`/pencarian?${searchParams.toString()}`);
    if (onClose) {
      onClose();
    }
  };

  const removeRecentSearch = (searchQuery, e) => {
    e.stopPropagation();
    const newRecentSearches = recentSearches.filter(s => s.query !== searchQuery);
    try {
      localStorage.setItem('promedia-recent-searches', JSON.stringify(newRecentSearches));
      setRecentSearches(newRecentSearches);
    } catch (error) {
      console.warn('Failed to remove recent search:', error);
    }
  };

  const clearRecentSearches = () => {
    try {
      localStorage.removeItem('promedia-recent-searches');
      setRecentSearches([]);
    } catch (error) {
      console.warn('Failed to clear recent searches:', error);
    }
  };

  const filteredSuggestions = searchSuggestions.filter(suggestion =>
    suggestion.title.toLowerCase().includes(query.toLowerCase())
  );

  const showRecentSearches = query.length === 0 && recentSearches.length > 0;

  return (
    <SearchContainer>
      {onClose && (
        <CloseButton
          onClick={onClose}
          aria-label="Tutup pencarian"
        >
          <X size={20} />
        </CloseButton>
      )}

      <SearchForm onSubmit={handleSubmit} role="search">
        <SearchInputWrapper>
          <SearchIcon>
            <Search size={24} />
          </SearchIcon>
          <SearchInput
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Cari berita, artikel, atau informasi kampus..."
            aria-label="Kolom pencarian berita"
            autoComplete="off"
          />
          <SearchButton
            type="submit"
            disabled={!query.trim() || isSearching}
            aria-label="Cari"
          >
            {isSearching ? 'Mencari...' : 'Cari'}
          </SearchButton>
        </SearchInputWrapper>

        <SearchFilters role="group" aria-label="Filter pencarian">
          <CategoryFilter
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter kategori"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </CategoryFilter>

          <DateFilter
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter waktu"
          >
            {dateFilters.map(filter => (
              <option key={filter.value} value={filter.value}>
                {filter.label}
              </option>
            ))}
          </DateFilter>
        </SearchFilters>
      </SearchForm>

      {showSuggestions && (
        <SuggestionsContainer role="listbox">
          {showRecentSearches ? (
            <RecentSearches>
              <RecentSearchesTitle>Pencarian Terkini</RecentSearchesTitle>
              <RecentSearchList>
                {recentSearches.map((search, index) => (
                  <RecentSearchItem key={search.query + index}>
                    <RecentSearchButton
                      onClick={() => handleRecentSearchClick(search)}
                      aria-label={`Pencarian: ${search.query}`}
                    >
                      <Clock size={16} />
                      <span>{search.query}</span>
                    </RecentSearchButton>
                    <RemoveRecentButton
                      onClick={(e) => removeRecentSearch(search.query, e)}
                      aria-label={`Hapus pencarian: ${search.query}`}
                    >
                      <X size={16} />
                    </RemoveRecentButton>
                  </RecentSearchItem>
                ))}
              </RecentSearchList>
            </RecentSearches>
          ) : filteredSuggestions.length > 0 ? (
            <>
              <SuggestionsHeader>
                <SuggestionsTitle>
                  <TrendingUp size={16} />
                  Saran Pencarian
                </SuggestionsTitle>
              </SuggestionsHeader>
              <SuggestionsList>
                {filteredSuggestions.map(suggestion => (
                  <SuggestionItem key={suggestion.id}>
                    <SuggestionButton
                      onClick={() => handleSuggestionClick(suggestion)}
                      role="option"
                      aria-selected={false}
                    >
                      <SuggestionIcon>
                        {suggestion.type === 'event' ? (
                          <Calendar size={20} />
                        ) : (
                          <Search size={20} />
                        )}
                      </SuggestionIcon>
                      <SuggestionContent>
                        <SuggestionTitle>{suggestion.title}</SuggestionTitle>
                        <SuggestionMeta>
                          <span>{suggestion.category}</span>
                          <span>•</span>
                          <span>{suggestion.date}</span>
                        </SuggestionMeta>
                      </SuggestionContent>
                    </SuggestionButton>
                  </SuggestionItem>
                ))}
              </SuggestionsList>
            </>
          ) : query.length >= 2 ? (
            <NoResults>
              <NoResultsText>Tidak ada saran untuk "{query}"</NoResultsText>
            </NoResults>
          ) : null}
        </SuggestionsContainer>
      )}
    </SearchContainer>
  );
};

export default SearchBar;