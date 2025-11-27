import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import {
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  Reply,
  User,
  Send,
  MoreHorizontal,
  Flag,
  Trash2,
  Edit3
} from 'lucide-react';
import LoadingSpinner from '../UI/LoadingSpinner/LoadingSpinner';
import theme from '../../styles/theme';

const CommentSectionContainer = styled.section`
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing[6]};
  box-shadow: ${theme.shadows.sm};
  border: 1px solid ${theme.colors.border.primary};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[4]};
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  margin-bottom: ${theme.spacing[5]};

  h3 {
    font-size: ${theme.fontSizes.xl};
    font-weight: ${theme.fontWeights.bold};
    color: ${theme.colors.text.primary};
    margin: 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[4]};

    h3 {
      font-size: ${theme.fontSizes.lg};
    }
  }
`;

const CommentCount = styled.span`
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  padding: ${theme.spacing[1]} ${theme.spacing[3]};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semibold};
`;

const CommentForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
  margin-bottom: ${theme.spacing[6]};
  padding: ${theme.spacing[4]};
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.borderRadius.md};
  border: 1px solid ${theme.colors.border.light};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-bottom: ${theme.spacing[4]};
    padding: ${theme.spacing[3]};
  }
`;

const CommentTextarea = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: ${theme.spacing[3]};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  font-family: inherit;
  resize: vertical;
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
    min-height: 80px;
    padding: ${theme.spacing[2]};
  }
`;

const FormActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing[3]};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing[2]};
  }
`;

const CharCount = styled.span`
  font-size: ${theme.fontSizes.xs};
  color: ${props => props.isOverLimit ? theme.colors.error : theme.colors.text.tertiary};
`;

const SubmitButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[4]};
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.semibold};
  cursor: pointer;
  transition: ${theme.transitions.base};

  &:hover:not(:disabled) {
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
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    font-size: ${theme.fontSizes.xs};
  }
`;

const CommentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[5]};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[4]};
  }
`;

const CommentItem = styled.article`
  display: flex;
  gap: ${theme.spacing[3]};
  padding-bottom: ${theme.spacing[5]};
  border-bottom: 1px solid ${theme.colors.border.light};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[2]};
    padding-bottom: ${theme.spacing[4]};
  }
`;

const CommentAvatar = styled.img`
  width: 48px;
  height: 48px;
  border-radius: ${theme.borderRadius.full};
  object-fit: cover;
  border: 2px solid ${theme.colors.border.primary};
  flex-shrink: 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 40px;
    height: 40px;
  }
`;

const CommentContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[2]};
`;

const CommentHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  flex-wrap: wrap;
`;

const AuthorName = styled.span`
  font-weight: ${theme.fontWeights.semibold};
  color: ${theme.colors.text.primary};
  font-size: ${theme.fontSizes.sm};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

const CommentTime = styled.span`
  font-size: ${theme.fontSizes.xs};
  color: ${theme.colors.text.tertiary};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
  }
`;

const CommentText = styled.p`
  font-size: ${theme.fontSizes.sm};
  line-height: ${theme.lineHeights.relaxed};
  color: ${theme.colors.text.secondary};
  margin: 0;
  word-wrap: break-word;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

const CommentActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[3]};
  margin-top: ${theme.spacing[2]};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[2]};
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  padding: ${theme.spacing[1]} ${theme.spacing[2]};
  background: none;
  border: none;
  border-radius: ${theme.borderRadius.base};
  color: ${theme.colors.text.tertiary};
  font-size: ${theme.fontSizes.xs};
  cursor: pointer;
  transition: ${theme.transitions.base};

  &:hover {
    color: ${theme.colors.primary};
    background: ${theme.colors.background.secondary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  &.voted {
    color: ${props => props.type === 'up' ? theme.colors.success : theme.colors.error};
  }

  &.danger {
    color: ${theme.colors.error};

    &:hover {
      background: rgba(239, 68, 68, 0.1);
    }
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 10px;
    padding: ${theme.spacing[1]};
  }
`;

const RepliesContainer = styled.div`
  margin-left: ${theme.spacing[8]};
  margin-top: ${theme.spacing[4]};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    margin-left: ${theme.spacing[6]};
    gap: ${theme.spacing[3]};
  }
`;

const ReplyForm = styled.div`
  margin-top: ${theme.spacing[3]};
  display: flex;
  gap: ${theme.spacing[2]};
`;

const ReplyInput = styled.input`
  flex: 1;
  padding: ${theme.spacing[2]};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fontSizes.xs};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
  }
`;

const LoadMoreButton = styled.button`
  align-self: center;
  padding: ${theme.spacing[2]} ${theme.spacing[4]};
  background: ${theme.colors.background.secondary};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  color: ${theme.colors.text.secondary};
  font-size: ${theme.fontSizes.sm};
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

const EmptyState = styled.div`
  text-align: center;
  padding: ${theme.spacing[8]};
  color: ${theme.colors.text.tertiary};

  svg {
    margin-bottom: ${theme.spacing[3]};
    opacity: 0.5;
  }

  p {
    font-size: ${theme.fontSizes.sm};
    margin: 0;
  }
`;

// Sample data
const sampleComments = [
  {
    id: '1',
    author: 'Ahmad Rizki',
    avatar: '/images/users/ahmad-rizki.jpg',
    content: 'Informasi yang sangat bermanfaat! Terima kasih sudah berbagi artikel ini.',
    timestamp: '2024-11-27T10:30:00Z',
    votes: 24,
    userVote: 'up',
    replies: [
      {
        id: '1-1',
        author: 'Sarah Wijaya',
        avatar: '/images/users/sarah-wijaya.jpg',
        content: 'Sama-sama! Semoga bermanfaat untuk teman-teman mahasiswa lainnya.',
        timestamp: '2024-11-27T11:15:00Z',
        votes: 8,
        userVote: null
      }
    ]
  },
  {
    id: '2',
    author: 'Maya Sari',
    avatar: '/images/users/maya-sari.jpg',
    content: 'Apakah ada informasi lengkap mengenai syarat dan ketentuan yang harus dipenuhi?',
    timestamp: '2024-11-27T12:45:00Z',
    votes: 5,
    userVote: null,
    replies: []
  },
  {
    id: '3',
    author: 'Budi Santoso',
    avatar: '/images/users/budi-santoso.jpg',
    content: 'Saya sudah mendaftar tahun lalu tapi belum berhasil. Semoga tahun ini bisa lolos!',
    timestamp: '2024-11-27T14:20:00Z',
    votes: 12,
    userVote: null,
    replies: []
  }
];

const CommentSection = ({ articleId, comments = 0 }) => {
  const [commentList, setCommentList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [userVotes, setUserVotes] = useState({});

  const MAX_COMMENT_LENGTH = 1000;

  useEffect(() => {
    // Simulate loading comments
    const loadComments = async () => {
      setLoading(true);
      try {
        // In real app, fetch from API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCommentList(sampleComments);
      } catch (error) {
        console.error('Failed to load comments:', error);
      } finally {
        setLoading(false);
      }
    };

    if (comments > 0) {
      loadComments();
    }
  }, [articleId, comments]);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffMinutes = Math.ceil(diffTime / (1000 * 60));
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffMinutes < 60) {
      return `${diffMinutes} menit yang lalu`;
    } else if (diffHours < 24) {
      return `${diffHours} jam yang lalu`;
    } else if (diffDays < 7) {
      return `${diffDays} hari yang lalu`;
    } else {
      return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || commentText.length > MAX_COMMENT_LENGTH) return;

    setSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newComment = {
        id: Date.now().toString(),
        author: 'User Login', // In real app, get from auth context
        avatar: '/images/users/default-avatar.jpg',
        content: commentText,
        timestamp: new Date().toISOString(),
        votes: 0,
        userVote: null,
        replies: []
      };

      setCommentList(prev => [newComment, ...prev]);
      setCommentText('');
    } catch (error) {
      console.error('Failed to submit comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async (commentId, voteType) => {
    const currentVote = userVotes[commentId];
    const newVote = currentVote === voteType ? null : voteType;

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setUserVotes(prev => ({ ...prev, [commentId]: newVote }));

      // Update comment votes count
      setCommentList(prev => prev.map(comment => {
        if (comment.id === commentId) {
          const voteChange = newVote === null ?
            (currentVote === 'up' ? -1 : 1) :
            (newVote === 'up' ? 1 : -1);
          return { ...comment, votes: comment.votes + voteChange };
        }
        return comment;
      }));
    } catch (error) {
      console.error('Failed to vote:', error);
    }
  };

  const handleReply = async (e, parentCommentId) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newReply = {
        id: `${parentCommentId}-${Date.now()}`,
        author: 'User Login',
        avatar: '/images/users/default-avatar.jpg',
        content: replyText,
        timestamp: new Date().toISOString(),
        votes: 0,
        userVote: null,
        replies: []
      };

      setCommentList(prev => prev.map(comment => {
        if (comment.id === parentCommentId) {
          return { ...comment, replies: [...comment.replies, newReply] };
        }
        return comment;
      }));

      setReplyText('');
      setReplyTo(null);
    } catch (error) {
      console.error('Failed to submit reply:', error);
    }
  };

  const CommentComponent = ({ comment, isReply = false }) => {
    const userVote = userVotes[comment.id];

    return (
      <CommentItem>
        <CommentAvatar
          src={comment.avatar}
          alt={comment.author}
        />
        <CommentContent>
          <CommentHeader>
            <AuthorName>{comment.author}</AuthorName>
            <CommentTime>{formatDate(comment.timestamp)}</CommentTime>
          </CommentHeader>
          <CommentText>{comment.content}</CommentText>
          <CommentActions>
            <ActionButton
              type="up"
              voted={userVote === 'up'}
              onClick={() => handleVote(comment.id, 'up')}
              aria-label={`Sukai komentar ${comment.author}`}
            >
              <ThumbsUp size={14} />
              <span>{comment.votes || 0}</span>
            </ActionButton>
            <ActionButton
              type="down"
              voted={userVote === 'down'}
              onClick={() => handleVote(comment.id, 'down')}
              aria-label={`Tidak suka komentar ${comment.author}`}
            >
              <ThumbsDown size={14} />
            </ActionButton>
            {!isReply && (
              <ActionButton
                onClick={() => setReplyTo(replyTo === comment.id ? null : comment.id)}
                aria-label="Balas komentar"
              >
                <Reply size={14} />
                Balas
              </ActionButton>
            )}
            <ActionButton
              onClick={() => console.log('Report comment:', comment.id)}
              aria-label="Laporkan komentar"
              className="danger"
            >
              <Flag size={14} />
            </ActionButton>
          </CommentActions>

          {!isReply && replyTo === comment.id && (
            <ReplyForm>
              <ReplyInput
                type="text"
                placeholder="Tulis balasan..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                maxLength={MAX_COMMENT_LENGTH}
                aria-label="Tulis balasan"
              />
              <SubmitButton onClick={(e) => handleReply(e, comment.id)}>
                <Send size={14} />
              </SubmitButton>
            </ReplyForm>
          )}

          {comment.replies && comment.replies.length > 0 && (
            <RepliesContainer>
              {comment.replies.map(reply => (
                <CommentComponent
                  key={reply.id}
                  comment={reply}
                  isReply={true}
                />
              ))}
            </RepliesContainer>
          )}
        </CommentContent>
      </CommentItem>
    );
  };

  if (comments === 0) {
    return (
      <CommentSectionContainer>
        <SectionHeader>
          <MessageCircle size={24} />
          <h3>Komentar</h3>
          <CommentCount>0</CommentCount>
        </SectionHeader>
        <EmptyState>
          <MessageCircle size={48} />
          <p>Belum ada komentar. Jadilah yang pertama berkomentar!</p>
        </EmptyState>
      </CommentSectionContainer>
    );
  }

  return (
    <CommentSectionContainer>
      <SectionHeader>
        <MessageCircle size={24} />
        <h3>Komentar</h3>
        <CommentCount>{comments}</CommentCount>
      </SectionHeader>

      <CommentForm onSubmit={handleSubmitComment}>
        <CommentTextarea
          placeholder="Tulis komentar Anda..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          maxLength={MAX_COMMENT_LENGTH}
          aria-label="Tulis komentar"
        />
        <FormActions>
          <CharCount isOverLimit={commentText.length > MAX_COMMENT_LENGTH}>
            {commentText.length}/{MAX_COMMENT_LENGTH}
          </CharCount>
          <SubmitButton
            type="submit"
            disabled={!commentText.trim() || submitting || commentText.length > MAX_COMMENT_LENGTH}
          >
            <Send size={16} />
            {submitting ? 'Mengirim...' : 'Kirim Komentar'}
          </SubmitButton>
        </FormActions>
      </CommentForm>

      {loading ? (
        <LoadingSpinner text="Memuat komentar..." />
      ) : (
        <CommentsList role="list" aria-label="Daftar komentar">
          {commentList.map(comment => (
            <CommentComponent
              key={comment.id}
              comment={comment}
            />
          ))}
        </CommentsList>
      )}

      {!loading && commentList.length < comments && (
        <LoadMoreButton>
          Muat Lebih Banyak Komentar
        </LoadMoreButton>
      )}
    </CommentSectionContainer>
  );
};

export default CommentSection;