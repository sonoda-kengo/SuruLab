import '../styles/globals.css';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function App({ Component, pageProps }: AppProps) {
  const { locale } = useRouter();
  useEffect(() => {
    document.documentElement.lang = locale === 'ja' ? 'ja' : 'en';
  }, [locale]);

  const theme = createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#232321',
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#a94f34',
      },
      background: {
        default: '#f8f7f3',
        paper: '#ffffff',
      },
      text: {
        primary: '#20201e',
        secondary: '#686762',
      },
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      button: { textTransform: 'none', fontWeight: 700 },
      h1: { letterSpacing: '-0.055em', lineHeight: 1.02 },
      h2: { letterSpacing: '-0.045em', lineHeight: 1.08 },
      h3: { letterSpacing: '-0.035em', lineHeight: 1.12 },
    },
  });
  return (
    <ThemeProvider theme={theme}>
      <Head>
        <link rel='icon' type='image/svg+xml' href='/favicon.svg' />
      </Head>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
