import { createGlobalStyle } from 'styled-components';
import theme from './theme';

const GlobalStyles = createGlobalStyle`
  /* Reset and base styles */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }

  html {
    font-size: 16px;
    line-height: 1.5;
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: ${theme.fonts.primary};
    font-weight: ${theme.fontWeights.normal};
    line-height: ${theme.lineHeights.normal};
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.background.primary};
    overflow-x: hidden;
  }

  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    font-family: ${theme.fonts.primary};
    font-weight: ${theme.fontWeights.semibold};
    line-height: ${theme.lineHeights.tight};
    color: ${theme.colors.text.primary};
    margin-bottom: ${theme.spacing[3]};
  }

  h1 {
    font-size: ${theme.fontSizes['3xl']};
    font-weight: ${theme.fontWeights.bold};
    line-height: ${theme.lineHeights.tight};
  }

  h2 {
    font-size: ${theme.fontSizes['2xl']};
    font-weight: ${theme.fontWeights.semibold};
  }

  h3 {
    font-size: ${theme.fontSizes.xl};
    font-weight: ${theme.fontWeights.semibold};
  }

  h4 {
    font-size: ${theme.fontSizes.lg};
    font-weight: ${theme.fontWeights.medium};
  }

  h5 {
    font-size: ${theme.fontSizes.base};
    font-weight: ${theme.fontWeights.medium};
  }

  h6 {
    font-size: ${theme.fontSizes.sm};
    font-weight: ${theme.fontWeights.medium};
  }

  p {
    margin-bottom: ${theme.spacing[4]};
    line-height: ${theme.lineHeights.relaxed};
    color: ${theme.colors.text.secondary};
  }

  /* Links */
  a {
    color: ${theme.colors.primary};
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

    &:visited {
      color: ${theme.colors.primaryDark};
    }
  }

  /* Lists */
  ul, ol {
    margin-bottom: ${theme.spacing[4]};
    padding-left: ${theme.spacing[6]};
  }

  li {
    margin-bottom: ${theme.spacing[2]};
    color: ${theme.colors.text.secondary};
  }

  /* Images */
  img {
    max-width: 100%;
    height: auto;
    display: block;
    margin-bottom: ${theme.spacing[4]};
    border-radius: ${theme.borderRadius.base};
  }

  /* Form elements */
  input, textarea, select, button {
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
    outline: none;

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  /* Tables */
  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: ${theme.spacing[4]};
  }

  th, td {
    padding: ${theme.spacing[3]} ${theme.spacing[4]};
    text-align: left;
    border-bottom: 1px solid ${theme.colors.border.primary};
  }

  th {
    font-weight: ${theme.fontWeights.semibold};
    color: ${theme.colors.text.primary};
    background-color: ${theme.colors.background.secondary};
  }

  /* Code blocks */
  code, pre {
    font-family: ${theme.fonts.monospace};
    background-color: ${theme.colors.gray[100]};
    border-radius: ${theme.borderRadius.sm};
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
  }

  code {
    font-size: 0.875em;
  }

  pre {
    padding: ${theme.spacing[4]};
    overflow-x: auto;
    white-space: pre-wrap;
    word-wrap: break-word;
  }

  /* Blockquote */
  blockquote {
    border-left: 4px solid ${theme.colors.primary};
    padding-left: ${theme.spacing[4]};
    margin: ${theme.spacing[4]} 0;
    font-style: italic;
    color: ${theme.colors.text.secondary};
  }

  /* Horizontal rule */
  hr {
    border: none;
    height: 1px;
    background-color: ${theme.colors.border.primary};
    margin: ${theme.spacing[6]} 0;
  }

  /* Focus styles for accessibility */
  *:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
    border-radius: ${theme.borderRadius.base};
  }

  /* Skip link for accessibility */
  .skip-link {
    position: absolute;
    top: -40px;
    left: 6px;
    background: ${theme.colors.primary};
    color: ${theme.colors.white};
    padding: ${theme.spacing[2]} ${theme.spacing[4]};
    text-decoration: none;
    border-radius: ${theme.borderRadius.base};
    z-index: ${theme.zIndex.skipLink};
    transition: ${theme.transitions.base};

    &:focus {
      top: 6px;
    }
  }

  /* Loading spinner */
  .loading-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 2px solid ${theme.colors.border.primary};
    border-radius: 50%;
    border-top-color: ${theme.colors.primary};
    animation: spin 1s ease-in-out infinite;
  }

  /* Screen reader only content */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${theme.colors.background.secondary};
  }

  ::-webkit-scrollbar-thumb {
    background: ${theme.colors.gray[400]};
    border-radius: ${theme.borderRadius.full};

    &:hover {
      background: ${theme.colors.gray[500]};
    }
  }

  /* Print styles */
  @media print {
    * {
      background: ${theme.colors.white} !important;
      color: ${theme.colors.black} !important;
      box-shadow: none !important;
      text-shadow: none !important;
    }

    a, a:visited {
      text-decoration: underline;
    }

    pre, blockquote {
      border: 1px solid ${theme.colors.gray[300]};
      page-break-inside: avoid;
    }

    thead {
      display: table-header-group;
    }

    tr, img {
      page-break-inside: avoid;
    }

    img {
      max-width: 100% !important;
    }

    p, h2, h3 {
      orphans: 3;
      widows: 3;
    }

    h2, h3 {
      page-break-after: avoid;
    }
  }

  /* Animation keyframes */
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideInUp {
    from {
      transform: translateY(20px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes slideInDown {
    from {
      transform: translateY(-20px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* Utility classes */
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${theme.spacing[4]};

    @media (min-width: ${theme.breakpoints.sm}) {
      padding: 0 ${theme.spacing[6]};
    }

    @media (min-width: ${theme.breakpoints.lg}) {
      padding: 0 ${theme.spacing[8]};
    }
  }

  .text-center {
    text-align: center;
  }

  .text-left {
    text-align: left;
  }

  .text-right {
    text-align: right;
  }

  .hidden {
    display: none;
  }

  .invisible {
    visibility: hidden;
  }

  /* Indonesian-specific styles */
  .indonesian-date {
    font-weight: ${theme.fontWeights.medium};
    color: ${theme.colors.text.tertiary};
  }

  .category-badge {
    display: inline-block;
    padding: ${theme.spacing[1]} ${theme.spacing[3]};
    font-size: ${theme.fontSizes.xs};
    font-weight: ${theme.fontWeights.medium};
    text-transform: uppercase;
    letter-spacing: 0.025em;
    border-radius: ${theme.borderRadius.full};
    background-color: ${theme.colors.primary};
    color: ${theme.colors.white};
    transition: ${theme.transitions.fast};

    &:hover {
      background-color: ${theme.colors.primaryDark};
    }
  }

  /* Responsive text sizes */
  @media (max-width: ${theme.breakpoints.sm}) {
    h1 {
      font-size: ${theme.fontSizes['2xl']};
    }

    h2 {
      font-size: ${theme.fontSizes.xl};
    }

    h3 {
      font-size: ${theme.fontSizes.lg};
    }
  }

  /* High contrast mode support */
  @media (prefers-contrast: high) {
    :root {
      --text-color: ${theme.colors.black};
      --background-color: ${theme.colors.white};
      --border-color: ${theme.colors.black};
    }

    body {
      color: var(--text-color);
      background-color: var(--background-color);
    }

    a {
      color: var(--text-color);
      font-weight: ${theme.fontWeights.semibold};
    }

    *:focus-visible {
      outline: 3px solid var(--text-color);
      outline-offset: 2px;
    }
  }

  /* Reduced motion support */
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default GlobalStyles;