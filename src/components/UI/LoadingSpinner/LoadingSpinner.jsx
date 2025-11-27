import React from 'react';
import styled, { keyframes } from 'styled-components';
import theme from '../../../styles/theme';

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const bounce = keyframes`
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${props => props.fullScreen ? theme.spacing[8] : theme.spacing[4]};
  min-height: ${props => props.fullScreen ? '50vh' : 'auto'};
  background: ${props => props.overlay ? 'rgba(255, 255, 255, 0.9)' : 'transparent'};
  border-radius: ${theme.borderRadius.lg};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${props => props.fullScreen ? theme.spacing[6] : theme.spacing[3]};
  }
`;

const SpinnerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing[3]};
`;

const SpinnerRing = styled.div`
  width: ${props => props.size === 'small' ? '24px' : props.size === 'large' ? '64px' : '40px'};
  height: ${props => props.size === 'small' ? '24px' : props.size === 'large' ? '64px' : '40px'};
  border: ${props => props.size === 'small' ? '3px' : props.size === 'large' ? '4px' : '3px'} solid ${theme.colors.border.light};
  border-top: ${props => props.size === 'small' ? '3px' : props.size === 'large' ? '4px' : '3px'} solid ${theme.colors.primary};
  border-radius: ${theme.borderRadius.full};
  animation: ${spin} 1s linear infinite;

  @media (max-width: ${theme.breakpoints.sm}) {
    width: ${props => props.size === 'small' ? '20px' : props.size === 'large' ? '56px' : '32px'};
    height: ${props => props.size === 'small' ? '20px' : props.size === 'large' ? '56px' : '32px'};
  }
`;

const DotsContainer = styled.div`
  display: flex;
  gap: ${theme.spacing[2]};
  align-items: center;
`;

const Dot = styled.div`
  width: ${props => props.size === 'small' ? '8px' : props.size === 'large' ? '16px' : '12px'};
  height: ${props => props.size === 'small' ? '8px' : props.size === 'large' ? '16px' : '12px'};
  background: ${theme.colors.primary};
  border-radius: ${theme.borderRadius.full};
  animation: ${bounce} 1.4s ease-in-out infinite both;
  animation-delay: ${props => props.delay}s;

  @media (max-width: ${theme.breakpoints.sm}) {
    width: ${props => props.size === 'small' ? '6px' : props.size === 'large' ? '14px' : '10px'};
    height: ${props => props.size === 'small' ? '6px' : props.size === 'large' ? '14px' : '10px'};
  }
`;

const BarsContainer = styled.div`
  display: flex;
  gap: ${theme.spacing[1]};
  align-items: flex-end;
  height: ${props => props.size === 'small' ? '24px' : props.size === 'large' ? '48px' : '32px'};
`;

const Bar = styled.div`
  width: ${props => props.size === 'small' ? '3px' : props.size === 'large' ? '6px' : '4px'};
  background: ${theme.colors.primary};
  border-radius: ${theme.borderRadius.sm};
  animation: ${pulse} 1.2s ease-in-out infinite;
  animation-delay: ${props => props.delay}s;
  height: ${props => props.percentage}%;
`;

const LoadingText = styled.p`
  color: ${theme.colors.text.secondary};
  font-size: ${props => props.size === 'small' ? theme.fontSizes.xs : props.size === 'large' ? theme.fontSizes.base : theme.fontSizes.sm};
  font-weight: ${theme.fontWeights.medium};
  margin: 0;
  text-align: center;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${props => props.size === 'small' ? theme.fontSizes.xs : props.size === 'large' ? theme.fontSizes.sm : theme.fontSizes.xs};
  }
`;

const SkeletonCard = styled.div`
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing[4]};
  animation: ${pulse} 1.5s ease-in-out infinite;

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[3]};
  }
`;

const SkeletonImage = styled.div`
  width: 100%;
  height: ${props => props.height || '200px'};
  background: linear-gradient(90deg, ${theme.colors.gray[200]} 25%, ${theme.colors.gray[300]} 50%, ${theme.colors.gray[200]} 75%);
  background-size: 200% 100%;
  border-radius: ${theme.borderRadius.md};
  animation: ${pulse} 1.5s ease-in-out infinite;

  @media (max-width: ${theme.breakpoints.sm}) {
    height: ${props => (parseInt(props.height) * 0.75) || '150px'};
  }
`;

const SkeletonLine = styled.div`
  height: ${props => props.height || '16px'};
  background: linear-gradient(90deg, ${theme.colors.gray[200]} 25%, ${theme.colors.gray[300]} 50%, ${theme.colors.gray[200]} 75%);
  background-size: 200% 100%;
  border-radius: ${theme.borderRadius.sm};
  margin-bottom: ${theme.spacing[2]};
  width: ${props => props.width || '100%'};
  animation: ${pulse} 1.5s ease-in-out infinite;

  @media (max-width: ${theme.breakpoints.sm}) {
    height: ${props => (parseInt(props.height) * 0.875) || '14px'};
  }
`;

const SkeletonAvatar = styled.div`
  width: ${props => props.size || '40px'};
  height: ${props => props.size || '40px'};
  background: linear-gradient(90deg, ${theme.colors.gray[200]} 25%, ${theme.colors.gray[300]} 50%, ${theme.colors.gray[200]} 75%);
  background-size: 200% 100%;
  border-radius: ${theme.borderRadius.full};
  animation: ${pulse} 1.5s ease-in-out infinite;
  flex-shrink: 0;
`;

const LoadingSpinner = ({
  variant = 'ring',
  size = 'medium',
  text = 'Memuat...',
  fullScreen = false,
  overlay = false,
  'aria-label': ariaLabel = 'Memuat konten',
  ...props
}) => {
  const renderSpinner = () => {
    switch (variant) {
      case 'dots':
        return (
          <DotsContainer>
            <Dot size={size} delay={0} />
            <Dot size={size} delay={0.2} />
            <Dot size={size} delay={0.4} />
          </DotsContainer>
        );

      case 'bars':
        return (
          <BarsContainer size={size}>
            <Bar size={size} delay={0} percentage={40} />
            <Bar size={size} delay={0.1} percentage={60} />
            <Bar size={size} delay={0.2} percentage={80} />
            <Bar size={size} delay={0.3} percentage={100} />
          </BarsContainer>
        );

      case 'ring':
      default:
        return <SpinnerRing size={size} />;
    }
  };

  return (
    <LoadingContainer
      fullScreen={fullScreen}
      overlay={overlay}
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
      {...props}
    >
      <SpinnerWrapper>
        {renderSpinner()}
        {text && <LoadingText size={size}>{text}</LoadingText>}
      </SpinnerWrapper>
    </LoadingContainer>
  );
};

// Skeleton components for loading states
LoadingSpinner.SkeletonCard = ({ children, ...props }) => (
  <SkeletonCard {...props}>
    {children}
  </SkeletonCard>
);

LoadingSpinner.SkeletonImage = ({ height, ...props }) => (
  <SkeletonImage height={height} {...props} />
);

LoadingSpinner.SkeletonLine = ({ height, width, ...props }) => (
  <SkeletonLine height={height} width={width} {...props} />
);

LoadingSpinner.SkeletonAvatar = ({ size, ...props }) => (
  <SkeletonAvatar size={size} {...props} />
);

// Predefined skeleton layouts
LoadingSpinner.ArticleCard = () => (
  <LoadingSpinner.SkeletonCard>
    <LoadingSpinner.SkeletonImage height="200px" />
    <LoadingSpinner.SkeletonLine height="24px" width="80%" />
    <LoadingSpinner.SkeletonLine height="16px" />
    <LoadingSpinner.SkeletonLine height="16px" width="90%" />
    <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing[2], marginTop: theme.spacing[3] }}>
      <LoadingSpinner.SkeletonAvatar size="32px" />
      <div style={{ flex: 1 }}>
        <LoadingSpinner.SkeletonLine height="14px" width="120px" />
        <LoadingSpinner.SkeletonLine height="12px" width="80px" />
      </div>
    </div>
  </LoadingSpinner.SkeletonCard>
);

LoadingSpinner.NewsletterForm = () => (
  <LoadingSpinner.SkeletonCard>
    <LoadingSpinner.SkeletonLine height="20px" width="150px" />
    <LoadingSpinner.SkeletonLine height="14px" />
    <LoadingSpinner.SkeletonLine height="14px" width="90%" />
    <div style={{ display: 'flex', gap: theme.spacing[2], marginTop: theme.spacing[3] }}>
      <LoadingSpinner.SkeletonLine height="40px" />
    </div>
  </LoadingSpinner.SkeletonCard>
);

export default LoadingSpinner;