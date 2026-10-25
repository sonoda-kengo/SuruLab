import { Box, Container, Link as MuiLink, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { getSiteLocale, siteCopy } from 'features/i18n/site-copy';

export default function Footer() {
  const router = useRouter();
  const locale = getSiteLocale(router.locale);

  return (
    <Box component='footer' sx={{ borderTop: '1px solid', borderColor: 'divider', py: 3 }}>
      <Container maxWidth='lg'>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent='space-between'
        >
          <Typography variant='body2' color='text.secondary'>
            © {new Date().getFullYear()} SuruLab · Kengo Sonoda
          </Typography>
          <Stack direction='row' spacing={2.5}>
            <MuiLink
              component={Link}
              href='/work'
              locale={locale}
              underline='hover'
              color='text.secondary'
              variant='body2'
            >
              {siteCopy[locale].nav.work}
            </MuiLink>
            <MuiLink
              href='https://www.linkedin.com/in/kengo-sonoda-011941242/'
              target='_blank'
              rel='noreferrer'
              underline='hover'
              color='text.secondary'
              variant='body2'
            >
              LinkedIn
            </MuiLink>
            <MuiLink
              href='mailto:surulab.inc@gmail.com'
              underline='hover'
              color='text.secondary'
              variant='body2'
            >
              Email
            </MuiLink>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
