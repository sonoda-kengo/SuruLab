import ArrowForward from '@mui/icons-material/ArrowForward';
import { Box, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Layout from 'components/layout';
import { getSiteLocale, siteCopy } from 'features/i18n/site-copy';

export default function About() {
  const { locale: routerLocale } = useRouter();
  const locale = getSiteLocale(routerLocale);
  const copy = siteCopy[locale].about;

  return (
    <Layout>
      <>
        <Head>
          <title>About Kengo Sonoda — SuruLab</title>
          <meta name='description' content={copy.intro} />
        </Head>
        <Box sx={{ pt: { xs: 8, md: 12 }, pb: 5, maxWidth: 900 }}>
          <Typography
            variant='overline'
            color='secondary.main'
            letterSpacing={1.5}
            fontWeight={700}
          >
            {copy.eyebrow}
          </Typography>
          <Typography
            component='h1'
            variant='h1'
            sx={{ mt: 1.5, fontSize: { xs: '3rem', md: '5rem' } }}
          >
            {copy.title}
          </Typography>
          <Typography
            variant='h5'
            color='text.secondary'
            sx={{ mt: 3, lineHeight: 1.7, fontWeight: 400, maxWidth: 760 }}
          >
            {copy.intro}
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 4, md: 8 }} sx={{ py: 5 }}>
          <Grid item xs={12} md={4}>
            <Typography variant='overline' color='text.secondary' letterSpacing={1.2}>
              {locale === 'ja' ? '01' : '01'}
            </Typography>
            <Typography component='h2' variant='h4' sx={{ mt: 1 }}>
              {copy.focus}
            </Typography>
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant='h6' fontWeight={400} color='text.secondary' lineHeight={1.8}>
              {copy.focusText}
            </Typography>
          </Grid>
        </Grid>
        <Grid container spacing={{ xs: 4, md: 8 }} sx={{ py: 5 }}>
          <Grid item xs={12} md={4}>
            <Typography variant='overline' color='text.secondary' letterSpacing={1.2}>
              02
            </Typography>
            <Typography component='h2' variant='h4' sx={{ mt: 1 }}>
              {copy.approach}
            </Typography>
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant='h6' fontWeight={400} color='text.secondary' lineHeight={1.8}>
              {copy.approachText}
            </Typography>
          </Grid>
        </Grid>
        <Grid container spacing={{ xs: 4, md: 8 }} sx={{ py: 5 }}>
          <Grid item xs={12} md={4}>
            <Typography variant='overline' color='text.secondary' letterSpacing={1.2}>
              03
            </Typography>
            <Typography component='h2' variant='h4' sx={{ mt: 1 }}>
              {copy.education}
            </Typography>
          </Grid>
          <Grid item xs={12} md={8}>
            <Stack direction='row' justifyContent='space-between' alignItems='center' gap={2}>
              <Box>
                <Typography variant='h6' fontWeight={400} color='text.secondary'>
                  {copy.educationText}
                </Typography>
                <Typography variant='body2' color='text.secondary' sx={{ mt: 0.5 }}>
                  {copy.educationFocus}
                </Typography>
              </Box>
              <MuiLink
                href='https://www.linkedin.com/in/kengo-sonoda-011941242/'
                target='_blank'
                rel='noreferrer'
                color='text.primary'
                underline='hover'
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  flexShrink: 0,
                  fontWeight: 700,
                }}
              >
                LinkedIn <ArrowForward sx={{ ml: 0.6, fontSize: 17 }} />
              </MuiLink>
            </Stack>
          </Grid>
        </Grid>
      </>
    </Layout>
  );
}
