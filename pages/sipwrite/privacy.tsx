import fs from 'fs';
import path from 'path';
import { Box, Divider, Link as MuiLink, Stack, Typography } from '@mui/material';
import Head from 'next/head';
import Link from 'next/link';
import { ReactNode } from 'react';
import Layout from 'components/layout';

type Props = { markdown: string };

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\((?:https?:\/\/|mailto:)[^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    const link = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)]+)\)$/);
    if (link) return <MuiLink key={key} href={link[2]}>{link[1]}</MuiLink>;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    const value = paragraph.join(' ');
    blocks.push(<Typography key={`p-${blocks.length}`} color='text.secondary' paragraph>{renderInline(value, `p-${blocks.length}`)}</Typography>);
    paragraph = [];
  };
  const flushList = () => {
    if (!list.length) return;
    blocks.push(
      <Box component='ul' key={`ul-${blocks.length}`} sx={{ color: 'text.secondary', pl: 3, mt: 0 }}>
        {list.map((item, index) => <li key={index}><Typography component='span' color='text.secondary'>{renderInline(item, `li-${blocks.length}-${index}`)}</Typography></li>)}
      </Box>,
    );
    list = [];
  };

  lines.forEach((line) => {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const item = line.match(/^\s*[-*+]\s+(.+)$/);
    if (!line.trim()) {
      flushParagraph();
      flushList();
    } else if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      const headingComponent = level === 1 ? 'h2' : level === 2 ? 'h3' : 'h4';
      blocks.push(
        <Typography key={`h-${blocks.length}`} component={headingComponent} variant={level === 1 ? 'h3' : level === 2 ? 'h5' : 'h6'} fontWeight='bold' sx={{ mt: level === 1 ? 0 : 1, mb: 1 }}>
          {renderInline(heading[2], `h-${blocks.length}`)}
        </Typography>,
      );
    } else if (item) {
      flushParagraph();
      list.push(item[1]);
    } else {
      flushList();
      paragraph.push(line.trim());
    }
  });
  flushParagraph();
  flushList();

  return <Stack spacing={1}>{blocks}</Stack>;
}

export default function SipWritePrivacy({ markdown }: Props) {
  return (
    <Layout>
      <>
        <Head>
          <title>SipWrite Privacy Policy | SuruLab</title>
          <meta name='description' content='Learn how SipWrite handles information and privacy requests.' />
        </Head>
        <Box sx={{ maxWidth: 800, mx: 'auto', py: { xs: 5, md: 9 } }}>
          <Typography variant='overline' color='text.secondary' letterSpacing={2}>SURULAB · PRIVACY</Typography>
          <Box sx={{ mt: 1 }}><Markdown source={markdown} /></Box>
          <Divider sx={{ my: 4 }} />
          <Typography variant='body2' color='text.secondary'>
            Need help with the app? Visit <Link href='/sipwrite/support'>SipWrite Support</Link>.
          </Typography>
        </Box>
      </>
    </Layout>
  );
}

export async function getStaticProps() {
  const markdownPath = path.join(process.cwd(), 'public', 'sipwrite-privacy.md');
  const markdown = fs.readFileSync(markdownPath, 'utf8');
  return { props: { markdown } };
}
