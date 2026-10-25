import { Box, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Layout from 'components/layout';
import { getSiteLocale, siteCopy } from 'features/i18n/site-copy';

export default function Contact() {
  const { locale: routerLocale } = useRouter();
  const locale = getSiteLocale(routerLocale);
  const copy = siteCopy[locale].contact;

  return (
    <Layout>
      <>
        <Head>
          <title>Contact Kengo Sonoda — SuruLab</title>
          <meta name='description' content={copy.intro} />
        </Head>
        <Box sx={{ pt: { xs: 8, md: 13 }, pb: 5, maxWidth: 900 }}>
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
            sx={{ mt: 3, lineHeight: 1.7, fontWeight: 400, maxWidth: 700 }}
          >
            {copy.intro}
          </Typography>
        </Box>

        <Grid
          container
          spacing={{ xs: 4, md: 8 }}
          sx={{ pt: 5 }}
        >
          <Grid item xs={12} sm={6}>
            <Typography variant='overline' color='text.secondary' letterSpacing={1.3}>
              {copy.email}
            </Typography>
            <Typography variant='h5' sx={{ mt: 1 }}>
              <MuiLink href='mailto:surulab.inc@gmail.com' color='text.primary' underline='hover'>
                surulab.inc@gmail.com
              </MuiLink>
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant='overline' color='text.secondary' letterSpacing={1.3}>
              {copy.location}
            </Typography>
            <Typography variant='h5' sx={{ mt: 1 }}>
              {locale === 'ja' ? 'オランダ・アムステルダム' : 'Amsterdam, the Netherlands'}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant='overline' color='text.secondary' letterSpacing={1.3}>
              {copy.social}
            </Typography>
            <Stack direction='row' spacing={3} sx={{ mt: 1 }}>
              <MuiLink
                href='https://www.linkedin.com/in/kengo-sonoda-011941242/'
                target='_blank'
                rel='noreferrer'
                color='text.primary'
                underline='hover'
              >
                {copy.linkedIn}
              </MuiLink>
              <MuiLink
                href='https://github.com/sonoda-kengo'
                target='_blank'
                rel='noreferrer'
                color='text.primary'
                underline='hover'
              >
                GitHub
              </MuiLink>
            </Stack>
          </Grid>
        </Grid>
      </>
    </Layout>
  );
}
