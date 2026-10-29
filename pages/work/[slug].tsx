import ArrowBack from '@mui/icons-material/ArrowBack';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { Box, Button, Chip, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from 'components/layout';
import { getSiteLocale, SiteLocale, siteCopy } from 'features/i18n/site-copy';
import { Project, projectText, projects } from 'features/work/projects';

interface Props {
  project: Project;
  locale: SiteLocale;
}

export default function ProjectDetail({ project, locale: pageLocale }: Props) {
  const router = useRouter();
  const locale = getSiteLocale(router.locale ?? pageLocale);
  const text = projectText(project, locale);
  const copy = siteCopy[locale];

  return (
    <Layout>
      <>
        <Head>
          <title>{text.title} — SuruLab</title>
          <meta name='description' content={text.summary} />
        </Head>
        <Box sx={{ pt: { xs: 7, md: 11 }, pb: 5 }}>
          <MuiLink
            component={Link}
            href='/work'
            locale={locale}
            underline='hover'
            color='text.secondary'
            sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.7 }}
          >
            <ArrowBack sx={{ fontSize: 17 }} /> {copy.detail.back}
          </MuiLink>
          <Typography
            variant='overline'
            color='secondary.main'
            letterSpacing={1.5}
            fontWeight={700}
            sx={{ display: 'block', mt: 6 }}
          >
            {text.category} · {text.period}
          </Typography>
          <Typography
            component='h1'
            variant='h1'
            sx={{ mt: 1.5, fontSize: { xs: '3rem', md: '5rem' }, maxWidth: 940 }}
          >
            {text.title}
          </Typography>
          <Typography
            variant='h5'
            color='text.secondary'
            sx={{ mt: 3, maxWidth: 760, lineHeight: 1.65, fontWeight: 400 }}
          >
            {text.summary}
          </Typography>
        </Box>

        <Grid
          container
          spacing={{ xs: 4, md: 8 }}
          sx={{ py: { xs: 4, md: 6 } }}
        >
          <Grid item xs={12} md={4}>
            <Typography variant='overline' color='text.secondary' letterSpacing={1.3}>
              {copy.detail.role}
            </Typography>
            <Typography fontWeight={700} sx={{ mt: 0.5 }}>
              {text.role}
            </Typography>
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant='overline' color='text.secondary' letterSpacing={1.3}>
              {copy.detail.focus}
            </Typography>
            <Stack spacing={2} sx={{ mt: 1.5 }}>
              {text.highlights.map((highlight, index) => (
                <Stack key={highlight} direction='row' spacing={2}>
                  <Typography variant='body2' color='secondary.main' fontWeight={700}>
                    0{index + 1}
                  </Typography>
                  <Typography color='text.secondary' sx={{ lineHeight: 1.75 }}>
                    {highlight}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ py: 4, borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography variant='overline' color='text.secondary' letterSpacing={1.3}>
            {copy.detail.stack}
          </Typography>
          <Stack direction='row' flexWrap='wrap' gap={1} sx={{ mt: 1.5 }}>
            {project.stack.map((technology) => (
              <Chip
                key={technology}
                label={technology}
                variant='outlined'
                sx={{ borderColor: 'divider' }}
              />
            ))}
          </Stack>
        </Box>

        <Box sx={{ mt: { xs: 8, md: 12 }, py: 4, borderTop: '1px solid', borderColor: 'divider' }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button
              component={Link}
              href='/contact'
              locale={locale}
              variant='contained'
              endIcon={<ArrowForward />}
              sx={{ borderRadius: 99, px: 2.5, py: 1.2 }}
            >
              {copy.detail.contact}
            </Button>
            {project.slug === 'sipwrite' && (
              <>
                <Button
                  component={Link}
                  href='/sipwrite/privacy'
                  locale={locale}
                  variant='outlined'
                  sx={{ borderRadius: 99, px: 2.5, py: 1.2 }}
                >
                  {locale === 'ja' ? 'プライバシーポリシー' : 'Privacy Policy'}
                </Button>
                <Button
                  component={Link}
                  href='/sipwrite/support'
                  locale={locale}
                  variant='outlined'
                  sx={{ borderRadius: 99, px: 2.5, py: 1.2 }}
                >
                  {locale === 'ja' ? 'サポート' : 'Support'}
                </Button>
              </>
            )}
          </Stack>
        </Box>
      </>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.flatMap((project) =>
    (['en', 'ja'] as const).map((locale) => ({
      params: { slug: project.slug },
      locale,
    })),
  ),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params, locale }) => {
  const project = projects.find((item) => item.slug === params?.slug);
  if (!project) return { notFound: true };
  return { props: { project, locale: getSiteLocale(locale) } };
};
