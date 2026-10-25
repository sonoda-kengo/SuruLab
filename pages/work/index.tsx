import ArrowForward from '@mui/icons-material/ArrowForward';
import { Box, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from 'components/layout';
import { ProjectCard } from 'components/work/project-card';
import { getSiteLocale, siteCopy } from 'features/i18n/site-copy';
import { projects } from 'features/work/projects';

const career = {
  en: [
    ['Apr 2026 — now', 'Freelance', 'Full Stack / AI Engineer', 'Amsterdam · Remote'],
    ['Nov 2024 — Dec 2025', 'Freelance', 'Product Manager', 'Tokyo · Hybrid'],
    ['Nov 2022 — Dec 2025', 'Freelance', 'Backend Engineer', 'Tokyo · Hybrid'],
    ['Apr 2021 — Mar 2023', 'capa', 'Backend Engineer', 'Tokyo'],
    ['Jun 2020 — Mar 2021', 'capa', 'Software Engineering Intern', 'Tokyo'],
  ],
  ja: [
    ['2026年4月 — 現在', 'Freelance', 'Full Stack / AI Engineer', 'Amsterdam · Remote'],
    ['2024年11月 — 2025年12月', 'Freelance', 'Product Manager', 'Tokyo · Hybrid'],
    ['2022年11月 — 2025年12月', 'Freelance', 'Backend Engineer', 'Tokyo · Hybrid'],
    ['2021年4月 — 2023年3月', 'capa', 'Backend Engineer', 'Tokyo'],
    ['2020年6月 — 2021年3月', 'capa', 'Software Engineering Intern', 'Tokyo'],
  ],
};

export default function Work() {
  const router = useRouter();
  const locale = getSiteLocale(router.locale);
  const copy = siteCopy[locale];

  return (
    <Layout>
      <>
        <Head>
          <title>Selected Work — SuruLab</title>
          <meta
            name='description'
            content='Selected AI, SaaS, and business software projects by Kengo Sonoda.'
          />
        </Head>
        <Box sx={{ pt: { xs: 8, md: 12 }, pb: 5, maxWidth: 850 }}>
          <Typography
            variant='overline'
            color='secondary.main'
            letterSpacing={1.5}
            fontWeight={700}
          >
            {copy.work.eyebrow}
          </Typography>
          <Typography
            component='h1'
            variant='h1'
            sx={{ mt: 1.5, fontSize: { xs: '3rem', md: '5rem' } }}
          >
            {copy.work.title}
          </Typography>
          <Typography
            variant='h6'
            color='text.secondary'
            sx={{ mt: 3, fontWeight: 400, lineHeight: 1.7, maxWidth: 700 }}
          >
            {copy.work.intro}
          </Typography>
        </Box>

        <Box component='section' sx={{ mb: { xs: 10, md: 14 } }}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              index={`0${index + 1}`}
            />
          ))}
        </Box>

        <Box component='section' sx={{ mb: { xs: 10, md: 14 } }}>
          <Typography
            variant='overline'
            color='secondary.main'
            letterSpacing={1.5}
            fontWeight={700}
          >
            {copy.work.experience}
          </Typography>
          <Grid container spacing={5} sx={{ mt: 0.5 }}>
            <Grid item xs={12} md={4}>
              <Typography
                component='h2'
                variant='h2'
                sx={{ fontSize: { xs: '2.3rem', md: '2.8rem' } }}
              >
                {locale === 'ja' ? '職歴' : 'Career timeline'}
              </Typography>
              <Typography color='text.secondary' sx={{ mt: 1.5, lineHeight: 1.7 }}>
                {locale === 'ja'
                  ? 'AIエンジニアリング、プロダクトマネジメント、バックエンド開発を経験。'
                  : 'A path through AI engineering, product management, and backend development.'}
              </Typography>
            </Grid>
            <Grid item xs={12} md={8}>
              <Stack>
                {career[locale].map(([period, company, role, place]) => (
                  <Stack
                    key={`${period}-${role}`}
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={{ xs: 0.5, sm: 2 }}
                    sx={{ py: 2, borderBottom: '1px solid', borderColor: 'divider' }}
                  >
                    <Typography variant='body2' color='text.secondary' sx={{ minWidth: 160 }}>
                      {period}
                    </Typography>
                    <Box flex={1}>
                      <Typography fontWeight={700}>{role}</Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {company} · {place}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
              <MuiLink
                href='https://www.linkedin.com/in/kengo-sonoda-011941242/'
                target='_blank'
                rel='noreferrer'
                underline='hover'
                color='text.primary'
                sx={{ display: 'inline-flex', alignItems: 'center', mt: 2.5, fontWeight: 700 }}
              >
                {copy.about.linkedin} <ArrowForward sx={{ ml: 0.7, fontSize: 17 }} />
              </MuiLink>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 4 }}>
          <Typography component='h2' variant='h3' sx={{ fontSize: { xs: '2rem', md: '2.7rem' } }}>
            {copy.work.contact}
          </Typography>
          <MuiLink
            component={Link}
            href='/contact'
            locale={locale}
            underline='hover'
            color='secondary.main'
            sx={{ display: 'inline-flex', alignItems: 'center', mt: 1.5, fontWeight: 700 }}
          >
            {copy.work.contactLink} <ArrowForward sx={{ ml: 0.7, fontSize: 17 }} />
          </MuiLink>
        </Box>
      </>
    </Layout>
  );
}
