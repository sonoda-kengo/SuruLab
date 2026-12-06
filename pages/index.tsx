import ArrowForward from '@mui/icons-material/ArrowForward';
import { Box, Button, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from 'components/layout';
import { ProjectCard } from 'components/work/project-card';
import { getSiteLocale, siteCopy } from 'features/i18n/site-copy';
import { projects } from 'features/work/projects';

const Home: NextPage = () => {
  const router = useRouter();
  const locale = getSiteLocale(router.locale);
  const copy = siteCopy[locale];
  const featuredProjects = projects.slice(0, 4);
  const experience =
    locale === 'ja'
      ? [
          ['2026年4月 —', 'Contrea, Inc. · Full Stack / AI Engineer'],
          ['2024 — 2025', '株式会社Kiei · Product Manager'],
          ['2022 — 2025', 'Sourcemaker · Backend Engineer'],
          ['2021年4月 — 2023年3月', 'CAPA Inc. · Software Engineer'],
          ['2020年6月 — 2021年3月', 'CAPA Inc. · Software Engineering Intern'],
        ]
      : [
          ['Apr 2026 — now', 'Contrea, Inc. · Full Stack / AI Engineer'],
          ['2024 — 2025', 'Kiei, Inc. · Product Manager'],
          ['2022 — 2025', 'Sourcemaker · Backend Engineer'],
          ['Apr 2021 — Mar 2023', 'CAPA Inc. · Software Engineer'],
          ['Jun 2020 — Mar 2021', 'CAPA Inc. · Software Engineering Intern'],
        ];

  return (
    <Layout>
      <>
        <Head>
          <title>SuruLab — Kengo Sonoda, Software Engineer</title>
          <meta
            name='description'
            content='Kengo Sonoda is an Amsterdam-based software engineer building AI products, SaaS, and business systems.'
          />
        </Head>

        <Box
          component='section'
          sx={{
            pt: { xs: 8, md: 13 },
            pb: { xs: 9, md: 12 },
            maxWidth: 1040,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography
            variant='overline'
            color='secondary.main'
            letterSpacing={1.8}
            fontWeight={700}
          >
            {copy.home.eyebrow}
          </Typography>
          <Typography
            component='h1'
            variant='h1'
            sx={{
              mt: 2.5,
              fontSize:
                locale === 'ja'
                  ? { xs: '2.25rem', sm: '3.5rem', md: '5rem' }
                  : { xs: '3rem', sm: '4.2rem', md: '5.5rem' },
              maxWidth: locale === 'ja' ? 1040 : 900,
              letterSpacing: locale === 'ja' ? 0 : '-0.045em',
              lineHeight: locale === 'ja' ? 1.2 : 1.02,
              ...(locale === 'ja' && {
                fontFamily: '"Zen Kaku Gothic Antique", sans-serif',
                fontWeight: 700,
              }),
            }}
          >
            {locale === 'ja' ? (
              <>
                <Box component='span' sx={{ display: 'block' }}>
                  課題の整理から、
                </Box>
                <Box component='span' sx={{ display: 'block' }}>
                  設計・開発・
                  <Box component='span' sx={{ display: { xs: 'block', sm: 'inline' } }}>
                    運用まで。
                  </Box>
                </Box>
              </>
            ) : (
              copy.home.title
            )}
          </Typography>
          <Typography
            variant='h6'
            color='text.secondary'
            sx={{ mt: 3.5, maxWidth: 680, fontWeight: 400, lineHeight: 1.75 }}
          >
            {copy.home.intro}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
            <Button
              component={Link}
              href='/work'
              locale={locale}
              variant='contained'
              endIcon={<ArrowForward />}
              sx={{ px: 2.5, py: 1.35, borderRadius: 99, bgcolor: 'primary.main' }}
            >
              {copy.home.primary}
            </Button>
            <Button
              component={Link}
              href='/contact'
              locale={locale}
              variant='outlined'
              sx={{
                px: 2.5,
                py: 1.35,
                borderRadius: 99,
                borderColor: 'divider',
                color: 'text.primary',
              }}
            >
              {copy.home.secondary}
            </Button>
          </Stack>
          <Typography variant='body2' color='text.secondary' sx={{ mt: 3 }}>
            {copy.home.availability}
          </Typography>
        </Box>

        <Box id='selected-work' component='section' sx={{ mb: { xs: 10, md: 15 }, pt: { xs: 7, md: 10 } }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent='space-between'
            alignItems={{ md: 'end' }}
            sx={{ mb: 2 }}
          >
            <Box>
              <Typography
                variant='overline'
                color='secondary.main'
                letterSpacing={1.5}
                fontWeight={700}
              >
                {copy.home.workEyebrow}
              </Typography>
              <Typography
                component='h2'
                variant='h2'
                sx={{
                  mt: 1.2,
                  fontSize: { xs: '2rem', md: '2.75rem' },
                  ...(locale === 'ja' && {
                    fontFamily: '"Zen Kaku Gothic Antique", sans-serif',
                    fontWeight: 700,
                  }),
                }}
              >
                {copy.home.workTitle}
              </Typography>
              <Typography color='text.secondary' sx={{ mt: 1.5 }}>
                {copy.home.workText}
              </Typography>
            </Box>
            <MuiLink
              component={Link}
              href='/work'
              locale={locale}
              underline='hover'
              color='text.primary'
              sx={{ mt: { xs: 2, md: 0 }, fontWeight: 700 }}
            >
              {copy.home.allWork}{' '}
              <ArrowForward sx={{ fontSize: 16, verticalAlign: 'middle', ml: 0.4 }} />
            </MuiLink>
          </Stack>
          <Box>
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} locale={locale} />
            ))}
          </Box>
        </Box>

        <Box
          id='experience'
          component='section'
          sx={{
            py: { xs: 5, md: 7 },
            mb: { xs: 10, md: 15 },
            borderTop: '1px solid',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Grid container spacing={{ xs: 4, md: 8 }}>
            <Grid item xs={12} md={5}>
              <Typography
                variant='overline'
                color='secondary.main'
                letterSpacing={1.5}
                fontWeight={700}
              >
                {copy.home.experienceEyebrow}
              </Typography>
              <Typography
                component='h2'
                variant='h2'
                sx={{
                  mt: 1.2,
                  fontSize: { xs: '2rem', md: '2.75rem' },
                  ...(locale === 'ja' && {
                    fontFamily: '"Zen Kaku Gothic Antique", sans-serif',
                    fontWeight: 700,
                  }),
                }}
              >
                {copy.home.experienceTitle}
              </Typography>
              <Typography color='text.secondary' sx={{ mt: 2, lineHeight: 1.75 }}>
                {copy.home.experienceText}
              </Typography>
              <MuiLink
                component={Link}
                href='/about'
                locale={locale}
                underline='hover'
                color='text.primary'
                sx={{ display: 'inline-block', mt: 2.5, fontWeight: 700 }}
              >
                {copy.home.aboutLink}{' '}
                <ArrowForward sx={{ fontSize: 16, verticalAlign: 'middle', ml: 0.4 }} />
              </MuiLink>
            </Grid>
            <Grid item xs={12} md={7}>
              <Stack spacing={0}>
                {experience.map(([period, title]) => (
                  <Stack
                    key={title}
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={{ xs: 0.4, sm: 2 }}
                    sx={{ py: 2.1, borderBottom: '1px solid', borderColor: 'divider' }}
                  >
                    <Typography variant='body2' color='text.secondary' sx={{ minWidth: 110 }}>
                      {period}
                    </Typography>
                    <Typography fontWeight={600}>{title}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Box
          component='section'
          sx={{ bgcolor: '#ece8df', borderRadius: 3, p: { xs: 3, sm: 5, md: 7 }, mb: 2 }}
        >
          {copy.home.contactEyebrow && (
            <Typography
              variant='overline'
              color='secondary.main'
              letterSpacing={1.5}
              fontWeight={700}
            >
              {copy.home.contactEyebrow}
            </Typography>
          )}
          <Typography
            component='h2'
            variant='h2'
            sx={{ mt: 1.2, fontSize: { xs: '2.5rem', md: '4rem' } }}
          >
            {copy.home.contactTitle}
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent='space-between'
            alignItems={{ sm: 'end' }}
            gap={3}
            sx={{ mt: 2 }}
          >
            <Typography color='text.secondary' sx={{ maxWidth: 520, lineHeight: 1.75 }}>
              {copy.home.contactText}
            </Typography>
            <Button
              component={Link}
              href='/contact'
              locale={locale}
              variant='contained'
              endIcon={<ArrowForward />}
              sx={{ px: 2.5, py: 1.35, borderRadius: 99, flexShrink: 0 }}
            >
              {copy.home.email}
            </Button>
          </Stack>
        </Box>
      </>
    </Layout>
  );
};

export default Home;
