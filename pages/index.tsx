import ArrowForward from '@mui/icons-material/ArrowForward';
import { Box, Button, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
import { GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from 'components/layout';
import { ProjectCard } from 'components/work/project-card';
import { getSiteLocale, SiteLocale, siteCopy } from 'features/i18n/site-copy';
import { fetchArticles } from 'features/rss/fetchArticles';
import LatestNoteArticle from 'features/rss/latest-note-article';
import { projects } from 'features/work/projects';
import { IArticle } from 'type/types';

interface Props {
  articles: IArticle[];
  locale: SiteLocale;
}

const Home: NextPage<Props> = ({ articles, locale: pageLocale }) => {
  const router = useRouter();
  const locale = getSiteLocale(router.locale ?? pageLocale);
  const copy = siteCopy[locale];
  const featuredProjects = projects.slice(0, 3);
  const experience =
    locale === 'ja'
      ? [
          ['2026 —', 'Freelance · Full Stack / AI Engineer'],
          ['2024 — 2025', 'Freelance · Product Manager'],
          ['2022 — 2025', 'Freelance · Backend Engineer'],
        ]
      : [
          ['2026 — now', 'Freelance · Full Stack / AI Engineer'],
          ['2024 — 2025', 'Freelance · Product Manager'],
          ['2022 — 2025', 'Freelance · Backend Engineer'],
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
          sx={{ pt: { xs: 9, md: 15 }, pb: { xs: 10, md: 16 }, maxWidth: 920 }}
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
            sx={{ mt: 2.5, fontSize: { xs: '3.35rem', sm: '4.6rem', md: '6rem' }, maxWidth: 900 }}
          >
            {copy.home.title}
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

        <Box component='section' sx={{ mb: { xs: 10, md: 15 } }}>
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
                sx={{ mt: 1.2, fontSize: { xs: '2.3rem', md: '3.25rem' } }}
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
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                index={`0${index + 1}`}
              />
            ))}
          </Box>
        </Box>

        <Box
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
                sx={{ mt: 1.2, fontSize: { xs: '2.3rem', md: '3rem' } }}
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

        {articles.length > 0 && (
          <Box component='section' sx={{ mb: { xs: 10, md: 15 } }}>
            <Typography
              variant='overline'
              color='secondary.main'
              letterSpacing={1.5}
              fontWeight={700}
            >
              {copy.home.notesEyebrow}
            </Typography>
            <Stack
              direction='row'
              justifyContent='space-between'
              alignItems='baseline'
              sx={{ mt: 1.2, mb: 3 }}
            >
              <Typography
                component='h2'
                variant='h2'
                sx={{ fontSize: { xs: '2.3rem', md: '3.25rem' } }}
              >
                {copy.home.notesTitle}
              </Typography>
              <MuiLink
                component={Link}
                href='/blog'
                locale={locale}
                underline='hover'
                color='text.primary'
                fontWeight={700}
              >
                {copy.home.notesMore}
              </MuiLink>
            </Stack>
            <LatestNoteArticle articleCount={2} articles={articles} />
          </Box>
        )}

        <Box
          component='section'
          sx={{ bgcolor: '#ece8df', borderRadius: 3, p: { xs: 3, sm: 5, md: 7 }, mb: 2 }}
        >
          <Typography
            variant='overline'
            color='secondary.main'
            letterSpacing={1.5}
            fontWeight={700}
          >
            {copy.home.contactEyebrow}
          </Typography>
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

export const getStaticProps: GetStaticProps<Props> = async ({ locale }) => {
  const articles = await fetchArticles();
  return { props: { articles, locale: getSiteLocale(locale) }, revalidate: 60 };
};

export default Home;
