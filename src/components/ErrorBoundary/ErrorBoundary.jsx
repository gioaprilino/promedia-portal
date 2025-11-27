import React from 'react';
import styled from 'styled-components';
import { AlertTriangle, RefreshCw, Home, Mail, ArrowLeft } from 'lucide-react';
import theme from '../../styles/theme';

const ErrorBoundaryContainer = styled.div`
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing[8]};
  background: ${theme.colors.background.secondary};
  border-radius: ${theme.borderRadius.lg};
  margin: ${theme.spacing[4]};

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[6]};
    margin: ${theme.spacing[3]};
  }
`;

const ErrorContent = styled.div`
  max-width: 500px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${theme.spacing[4]};
`;

const ErrorIcon = styled.div`
  width: 64px;
  height: 64px;
  background: ${theme.colors.error};
  border-radius: ${theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.white};

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 48px;
    height: 48px;
  }
`;

const ErrorTitle = styled.h1`
  font-size: ${theme.fontSizes['2xl']};
  font-weight: ${theme.fontWeights.bold};
  color: ${theme.colors.text.primary};
  margin: 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xl};
  }
`;

const ErrorMessage = styled.p`
  font-size: ${theme.fontSizes.base};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.lineHeights.relaxed};
  margin: 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.sm};
  }
`;

const ErrorDetails = styled.details`
  margin: ${theme.spacing[4]} 0;
  background: ${theme.colors.gray[100]};
  border: 1px solid ${theme.colors.border.primary};
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing[3]};
  text-align: left;
  width: 100%;

  summary {
    font-size: ${theme.fontSizes.sm};
    font-weight: ${theme.fontWeights.semibold};
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    padding: ${theme.spacing[2]};
    border-radius: ${theme.borderRadius.base};
    transition: ${theme.transitions.base};

    &:hover {
      background: ${theme.colors.gray[200]};
    }
  }

  pre {
    margin: ${theme.spacing[3]} 0 0 0;
    padding: ${theme.spacing[3]};
    background: ${theme.colors.gray[800]};
    color: ${theme.colors.white};
    border-radius: ${theme.borderRadius.sm};
    font-size: ${theme.fontSizes.xs};
    line-height: ${theme.lineHeights.normal};
    overflow-x: auto;
    white-space: pre-wrap;
    word-wrap: break-word;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    margin: ${theme.spacing[3]} 0;
    padding: ${theme.spacing[2]};

    summary {
      font-size: ${theme.fontSizes.xs];
    }

    pre {
      font-size: 10px;
    }
  }
`;

const ErrorActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[3]};
  width: 100%;

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing[2]};
  }
`;

const ActionRow = styled.div`
  display: flex;
  gap: ${theme.spacing[3]};
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    gap: ${theme.spacing[2]};
  }
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  background: ${props => props.primary ? theme.colors.primary : theme.colors.background.primary};
  color: ${props => props.primary ? theme.colors.white : theme.colors.text.primary};
  border: ${props => props.primary ? 'none' : `1px solid ${theme.colors.border.primary}`};
  border-radius: ${theme.borderRadius.md};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  cursor: pointer;
  transition: ${theme.transitions.base};
  text-decoration: none;

  &:hover {
    background: ${props => props.primary ? theme.colors.primaryDark : theme.colors.background.secondary};
    transform: translateY(-1px);
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  &:disabled {
    background: ${theme.colors.gray[400]};
    color: ${theme.colors.gray[600]};
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    font-size: ${theme.fontSizes.xs};
    justify-content: center;
  }
`;

const LinkButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  background: ${props => props.primary ? theme.colors.primary : theme.colors.background.primary};
  color: ${props => props.primary ? theme.colors.white : theme.colors.text.primary};
  border: ${props => props.primary ? 'none' : `1px solid ${theme.colors.border.primary}`};
  border-radius: ${theme.borderRadius.md};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  cursor: pointer;
  transition: ${theme.transitions.base};
  text-decoration: none;

  &:hover {
    background: ${props => props.primary ? theme.colors.primaryDark : theme.colors.background.secondary};
    transform: translateY(-1px);
    text-decoration: none;
    color: ${props => props.primary ? theme.colors.white : theme.colors.text.primary};
  }

  &:focus {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing[2]} ${theme.spacing[3]};
    font-size: ${theme.fontSizes.xs};
    justify-content: center;
  }
`;

const ReportSection = styled.div`
  margin-top: ${theme.spacing[4]};
  padding-top: ${theme.spacing[4]};
  border-top: 1px solid ${theme.colors.border.light};
  width: 100%;
`;

const ReportText = styled.p`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.tertiary};
  margin: 0 0 ${theme.spacing[2]} 0;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.fontSizes.xs};
  }
`;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorId: `err_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });

    // Log error to monitoring service
    console.error('Error Boundary caught an error:', error, errorInfo);

    // You could send error to an error reporting service here
    // this.logErrorToService(error, errorInfo, this.state.errorId);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  goBack = () => {
    window.history.back();
  };

  goHome = () => {
    window.location.href = '/';
  };

  renderErrorReport = () => {
    if (!this.state.error || !this.state.errorInfo) return null;

    const errorDetails = {
      errorId: this.state.errorId,
      message: this.state.error.message,
      stack: this.state.error.stack,
      componentStack: this.state.errorInfo.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    return (
      <ErrorDetails>
        <summary>
          Detail Kesalahan (ID: {this.state.errorId})
        </summary>
        <pre>
          {JSON.stringify(errorDetails, null, 2)}
        </pre>
      </ErrorDetails>
    );
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorBoundaryContainer role="alert" aria-labelledby="error-title">
          <ErrorContent>
            <ErrorIcon>
              <AlertTriangle size={32} />
            </ErrorIcon>

            <ErrorTitle id="error-title">
              Oops! Terjadi Kesalahan
            </ErrorTitle>

            <ErrorMessage>
              Maaf, terjadi kesalahan yang tidak terduga. Tim kami telah diberitahu dan sedang bekerja untuk memperbaiki masalah ini.
            </ErrorMessage>

            <ErrorActions>
              <ActionRow>
                <ActionButton primary onClick={this.handleReset}>
                  <RefreshCw size={16} />
                  Coba Lagi
                </ActionButton>

                <ActionButton onClick={this.handleReload}>
                  <RefreshCw size={16} />
                  Muat Ulang Halaman
                </ActionButton>
              </ActionRow>

              <ActionRow>
                <ActionButton onClick={this.goBack}>
                  <ArrowLeft size={16} />
                  Kembali
                </ActionButton>

                <LinkButton href="/">
                  <Home size={16} />
                  Beranda
                </LinkButton>
              </ActionRow>
            </ErrorActions>

            {process.env.NODE_ENV === 'development' && this.renderErrorReport()}

            <ReportSection>
              <ReportText>
                Masalah berlanjut? Laporkan kesalahan ini ke tim kami dengan ID: <strong>{this.state.errorId}</strong>
              </ReportText>
              <LinkButton
                href={`mailto:tech-support@promedia.id?subject=Laporan%20Kesalahan%20-%20${this.state.errorId}&body=Halo%20Tim%20Progressive%20Media,%0A%0ASaya%20menemukan%20kesalahan%20dengan%20ID:%20${this.state.errorId}%0A%0APesan%20kesalahan:%20${this.state.error?.message || 'Tidak%20ada%20pesan'}%0A%0AHalaman:%20${window.location.href}%0ABrowser:%20${navigator.userAgent}`}
                primary
              >
                <Mail size={16} />
                Laporkan Kesalahan
              </LinkButton>
            </ReportSection>
          </ErrorContent>
        </ErrorBoundaryContainer>
      );
    }

    return this.props.children;
  }
}

ErrorBoundary.displayName = 'ErrorBoundary';

export default ErrorBoundary;