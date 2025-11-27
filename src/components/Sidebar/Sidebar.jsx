import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Calendar, TrendingUp, FileText, Users, Award, Clock, ExternalLink, ChevronRight, Bell, Zap } from 'lucide-react';
import ArticleCard from '../Article/ArticleCard';
import LoadingSpinner from '../UI/LoadingSpinner/LoadingSpinner';
import theme from '../../styles/theme';

const SidebarContainer = styled.aside`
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

const SidebarSection = styled.section`
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing[5]};
  border: 1px solid ${theme.colors.border.primary};
  transition: ${theme.transitions.base};

  &:hover {
    box-shadow: ${theme.shadows.md};
    border-color: ${theme.colors.border.secondary};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[4]};
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  margin-bottom: ${theme.spacing[4]};
  padding-bottom: ${theme.spacing[3]};
  border-bottom: 2px solid ${theme.colors.border.primary};

  h3 {
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.bold};
    color: ${theme.colors.text.primary};
    margin: 0;
    flex: 1;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[3]};
    padding-bottom: ${theme.spacing[2]};

    h3 {
      font-size: ${theme.fontSizes.base};
    }
  }
`;

const SectionIcon = styled.div`
  color: ${props => props.color || theme.colors.primary};
  flex-shrink: 0;
`;

const ViewAllLink = styled.a`
  color: ${theme.colors.primary};
  font-size: ${theme.fontSizes.xs};
  font-weight: ${theme.fontWeights.medium};
  text-decoration: none;
  transition: ${theme.transitions.base};

  &:hover {
    color: ${theme.colors.primaryDark};
    text-decoration: underline;
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
    border-radius: ${theme.borderRadius.base};
  }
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
  counter-increment: trending-counter;

  &::before {
    content: counter(trending-counter);
    position: absolute;
    left: 0;
    top: 0;
    width: 28px;
    height: 28px;
    background: ${props => props.rank <= 3 ? theme.colors.primary : theme.colors.gray[400]};
    color: ${theme.colors.white};
    border-radius: ${theme.borderRadius.full};
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: ${theme.fontWeights.semibold};
    font-size: ${theme.fontSizes.sm};
  }

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding-left: ${theme.spacing[6]};
    margin-bottom: ${theme.spacing[3]};

    &::before {
      width: 24px;
      height: 24px;
      font-size: ${theme.fontSizes.xs};
    }
  }
`;

const TrendingLink = styled.a`
  color: ${theme.colors.text.primary};
  text-decoration: none;
  font-size: ${theme.fontSizes.sm};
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

const TrendingMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  margin-top: ${theme.spacing[1]};
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
    gap: ${theme.spacing[1]};
  }
`;

const EventList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[4]};
`;

const EventItem = styled.li`
  display: flex;
  gap: ${theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[2]};
  }
`;

const EventDate = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing[2]};
  min-width: 60px;
  text-align: center;
  border: 1px solid ${theme.colors.border.primary};

  .month {
    font-size: ${theme.fontSizes.xs};
    font-weight: ${theme.fontWeights.semibold};
    color: ${theme.colors.primary};
    text-transform: uppercase;
    letter-spacing: 0.025em;
  }

  .day {
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.bold};
    color: ${theme.colors.text.primary};
    line-height: ${theme.lineHeights.tight};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    min-width: 50px;
    padding: ${theme.spacing[1]};

    .month {
      font-size: 10px;
    }

    .day {
      font-size: ${theme.fontSizes.base};
    }
  }
`;

const EventContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[1]};
`;

const EventTitle = styled.a`
  color: ${theme.colors.text.primary};
  text-decoration: none;
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semibold};
  line-height: ${theme.lineHeights.snug};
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

const EventLocation = styled.div`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
`;

const EventTime = styled.div`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};
`;

const QuickLinksList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[2]};
`;

const QuickLinkItem = styled.li`
  border-bottom: 1px solid ${theme.colors.border.light};

  &:last-child {
    border-bottom: none;
  }
`;

const QuickLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing[3]} 0;
  color: ${theme.colors.text.secondary};
  text-decoration: none;
  font-size: ${theme.fontSizes.sm};
  transition: ${theme.transitions.base};

  &:hover {
    color: ${theme.colors.primary};
    transform: translateX(4px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
    border-radius: ${theme.borderRadius.base};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} 0;
    font-size: ${theme.fontSizes.xs];
  }
`;

const NewsletterForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
`;

const NewsletterInput = styled.input`
  padding: ${theme.spacing[3]};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  transition: ${theme.transitions.base};

  &::placeholder {
    color: ${theme.colors.text.light};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]};
    font-size: ${theme.fontSizes.xs};
  }
`;

const NewsletterButton = styled.button`
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing[3]};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semibold};
  cursor: pointer;
  transition: ${theme.transitions.base};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing[2]};

  &:hover {
    background: ${theme.colors.primaryDark};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  &:disabled {
    background: ${theme.colors.gray[400]};
    cursor: not-allowed;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]};
    font-size: ${theme.fontSizes.xs};
  }
`;

const TagCloud = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing[2]};
`;

const Tag = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  padding: ${theme.spacing[1]} ${theme.spacing[2]};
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

  .hash {
    opacity: 0.7;
  }
`;

// Sample data
const trendingArticles = [
  {
    id: 1,
    title: 'Beasiswa Pemerintah Indonesia 2024 Dibuka',
    url: '/artikel/beasiswa-pemerintah-2024',
    views: '12.5K',
    category: 'Mahasiswa'
  },
  {
    id: 2,
    title: 'Transformasi Digital di Kampus Indonesia',
    url: '/artikel/transformasi-digital-kampus',
    views: '8.3K',
    category: 'Kampus'
  },
  {
    id: 3,
    title: 'Panduan Lulus CPNS 2024 untuk Alumni',
    url: '/artikel/panduan-cpns-2024',
    views: '6.7K',
    category: 'Karir'
  },
  {
    id: 4,
    title: 'Tips Menghadapi Sidang Skripsi',
    url: '/artikel/tips-sidang-skripsi',
    views: '5.2K',
    category: 'Tips'
  },
  {
    id: 5,
    title: 'Festival Budaya Kampus 2024',
    url: '/artikel/festival-budaya-kampus-2024',
    views: '4.1K',
    category: 'Event'
  }
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Seminar Nasional Pendidikan 2024',
    date: '2024-12-05',
    time: '09:00',
    location: 'Jakarta Convention Center',
    url: '/event/seminar-nasional-pendidikan-2024'
  },
  {
    id: 2,
    title: 'Job Fair Mahasiswa Indonesia',
    date: '2024-12-10',
    time: '10:00',
    location: 'Balai Kartini, Jakarta',
    url: '/event/job-fair-mahasiswa-2024'
  },
  {
    id: 3,
    title: 'Lomba Debat Antar Kampus',
    date: '2024-12-15',
    time: '13:00',
    location: 'Universitas Indonesia',
    url: '/event/lomba-debat-2024'
  }
];

const quickLinks = [
  { title: 'Panduan Kampus Baru', url: '/panduan/kampus-baru', icon: FileText },
  { title: 'Tips Beasiswa', url: '/tips/beasiswa', icon: Award },
  { title: 'Lowongan Magang', url: '/karir/magang', icon: Users },
  { title: 'Event Mahasiswa', url: '/event/mahasiswa', icon: Calendar },
  { title: 'Kontak Redaksi', url: '/kontak', icon: ExternalLink }
];

const popularTags = [
  { name: 'beasiswa', count: 245 },
  { name: 'tips', count: 189 },
  { name: 'kampus', count: 167 },
  { name: 'karir', count: 145 },
  { name: 'organisasi', count: 123 },
  { name: 'event', count: 98 },
  { name: 'skripsi', count: 87 },
  { name: 'cpns', count: 76 }
];

const Sidebar = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [message, setMessage] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubscribing(true);
    setMessage('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      setMessage('Terima kasih telah berlangganan!');
      setEmail('');

      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessage('Maaf, terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsSubscribing(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    return {
      month: months[date.getMonth()],
      day: date.getDate()
    };
  };

  return (
    <SidebarContainer>
      {/* Trending Topics */}
      <SidebarSection>
        <SectionHeader>
          <SectionIcon color={theme.colors.error}>
            <TrendingUp size={20} />
          </SectionIcon>
          <h3>Sedang Trending</h3>
          <ViewAllLink href="/trending">Lihat Semua</ViewAllLink>
        </SectionHeader>

        <TrendingList role="list" aria-label="Artikel sedang trending">
          {trendingArticles.map((article, index) => (
            <TrendingItem key={article.id} rank={index + 1} role="listitem">
              <TrendingLink href={article.url}>
                {article.title}
              </TrendingLink>
              <TrendingMeta>
                <span>{article.category}</span>
                <span>•</span>
                <span>{article.views} views</span>
              </TrendingMeta>
            </TrendingItem>
          ))}
        </TrendingList>
      </SidebarSection>

      {/* Upcoming Events */}
      <SidebarSection>
        <SectionHeader>
          <SectionIcon color={theme.colors.categories.event}>
            <Calendar size={20} />
          </SectionIcon>
          <h3>Event Mendatang</h3>
          <ViewAllLink href="/event">Lihat Semua</ViewAllLink>
        </SectionHeader>

        <EventList role="list" aria-label="Event mendatang">
          {upcomingEvents.map(event => {
            const { month, day } = formatDate(event.date);
            return (
              <EventItem key={event.id} role="listitem">
                <EventDate>
                  <div className="month">{month}</div>
                  <div className="day">{day}</div>
                </EventDate>
                <EventContent>
                  <EventTitle href={event.url}>
                    {event.title}
                  </EventTitle>
                  <EventLocation>
                    <Zap size={12} />
                    {event.location}
                  </EventLocation>
                  <EventTime>
                    <Clock size={12} />
                    {event.time} WIB
                  </EventTime>
                </EventContent>
              </EventItem>
            );
          })}
        </EventList>
      </SidebarSection>

      {/* Quick Links */}
      <SidebarSection>
        <SectionHeader>
          <SectionIcon color={theme.colors.primary}>
            <ChevronRight size={20} />
          </SectionIcon>
          <h3>Link Cepat</h3>
        </SectionHeader>

        <QuickLinksList role="list" aria-label="Link cepat">
          {quickLinks.map((link, index) => (
            <QuickLinkItem key={link.title} role="listitem">
              <QuickLink href={link.url}>
                {link.title}
                <ExternalLink size={14} />
              </QuickLink>
            </QuickLinkItem>
          ))}
        </QuickLinksList>
      </SidebarSection>

      {/* Newsletter */}
      <SidebarSection>
        <SectionHeader>
          <SectionIcon color={theme.colors.categories.mahasiswa}>
            <Bell size={20} />
          </SectionIcon>
          <h3>Newsletter</h3>
        </SectionHeader>

        <NewsletterForm onSubmit={handleNewsletterSubmit} role="form" aria-label="Form newsletter">
          <NewsletterInput
            type="email"
            placeholder="Email Anda..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-label="Email untuk newsletter"
            disabled={isSubscribing}
          />
          <NewsletterButton
            type="submit"
            disabled={isSubscribing || !email.trim()}
            aria-label="Berlangganan newsletter"
          >
            <Bell size={16} />
            {isSubscribing ? 'Mendaftar...' : 'Berlangganan'}
          </NewsletterButton>

          {message && (
            <div
              role="status"
              aria-live="polite"
              style={{
                fontSize: theme.fontSizes.xs,
                color: message.includes('Terima kasih') ? theme.colors.success : theme.colors.error,
                textAlign: 'center',
                marginTop: theme.spacing[2]
              }}
            >
              {message}
            </div>
          )}
        </NewsletterForm>
      </SidebarSection>

      {/* Popular Tags */}
      <SidebarSection>
        <SectionHeader>
          <SectionIcon color={theme.colors.categories.opini}>
            <Hash size={20} />
          </SectionIcon>
          <h3>Tag Populer</h3>
          <ViewAllLink href="/tag">Lihat Semua</ViewAllLink>
        </SectionHeader>

        <TagCloud role="list" aria-label="Tag populer">
          {popularTags.map((tag) => (
            <Tag
              key={tag.name}
              href={`/tag/${tag.name}`}
              role="listitem"
            >
              <span className="hash">#</span>
              {tag.name}
              <span style={{ opacity: 0.6, fontSize: '10px' }}>
                ({tag.count})
              </span>
            </Tag>
          ))}
        </TagCloud>
      </SidebarSection>
    </SidebarContainer>
  );
};

export default Sidebar;