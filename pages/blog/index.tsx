import { Box, Typography } from '@mui/material';
import { GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import Layout from 'components/layout';
import { getSiteLocale, SiteLocale, siteCopy } from 'features/i18n/site-copy';
import { fetchArticles } from 'features/rss/fetchArticles';
import LatestNoteArticle from 'features/rss/latest-note-article';
import { IArticle } from 'type/types';

interface Props {
  articles: IArticle[];
  locale: SiteLocale;
}

const Blog: NextPage<Props> = ({ articles, locale }) => {
  const copy = siteCopy[locale].blog;

  return (
    <Layout>
      <>
        <Head>
          <title>Notes — SuruLab</title>
          <meta name='description' content={copy.intro} />
        </Head>
        <Box sx={{ pt: { xs: 8, md: 12 }, pb: 5, maxWidth: 850 }}>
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
            variant='h6'
            color='text.secondary'
            sx={{ mt: 3, fontWeight: 400, lineHeight: 1.7 }}
          >
            {copy.intro}
          </Typography>
        </Box>
        {articles.length ? (
          <LatestNoteArticle isAll articles={articles} />
        ) : (
          <Typography
            color='text.secondary'
            sx={{ borderTop: '1px solid', borderColor: 'divider', py: 4 }}
          >
            {locale === 'ja'
              ? '記事を読み込めませんでした。少し時間をおいて再度お試しください。'
              : 'Notes are temporarily unavailable. Please check back soon.'}
          </Typography>
        )}
      </>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps<Props> = async ({ locale }) => ({
  props: { articles: await fetchArticles(), locale: getSiteLocale(locale) },
  revalidate: 60,
});

export default Blog;
