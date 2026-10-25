import { Box, Button, Divider, Link as MuiLink, Stack, Typography } from '@mui/material';
import Head from 'next/head';
import Link from 'next/link';
import Layout from 'components/layout';

export default function SipWriteSupport() {
  return (
    <Layout>
      <>
        <Head>
          <title>SipWrite AI Support | SuruLab</title>
          <meta
            name='description'
            content='Get help with SipWrite AI. Contact support for questions, bug reports, and feedback.'
          />
        </Head>
        <Box sx={{ maxWidth: 760, mx: 'auto', py: { xs: 5, md: 9 } }}>
          <Typography variant='overline' color='text.secondary' letterSpacing={2}>
            SURULAB · APP SUPPORT
          </Typography>
          <Typography component='h1' variant='h3' fontWeight='bold' sx={{ mt: 1, mb: 2 }}>
            SipWrite AI Support
          </Typography>
          <Typography variant='h6' color='text.secondary' fontWeight='regular' sx={{ mb: 5 }}>
            SipWrite AI is a writing assistant that helps you review and improve your writing.
            We&apos;re here to help if you have a question or run into a problem.
          </Typography>

          <Stack spacing={3}>
            <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: 2, bgcolor: '#f7f6f1' }}>
              <Typography component='h2' variant='h5' fontWeight='bold' mb={1}>
                Contact support
              </Typography>
              <Typography mb={2}>
                For help, feedback, or privacy questions, email us. If you&apos;re reporting a bug,
                please include your device model, iOS version, and the steps to reproduce it. Please
                leave out passwords and other sensitive information.
              </Typography>
              <Button
                component='a'
                href='mailto:surulab.inc@gmail.com?subject=SipWrite%20AI%20Support'
                variant='contained'
                sx={{ color: 'text.primary', textTransform: 'none', fontWeight: 'bold' }}
              >
                Email SipWrite AI Support
              </Button>
              <Typography variant='body2' color='text.secondary' mt={1.5}>
                <MuiLink href='mailto:surulab.inc@gmail.com'>surulab.inc@gmail.com</MuiLink>
              </Typography>
            </Box>

            <Box
              sx={{
                p: { xs: 3, md: 4 },
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
              }}
            >
              <Typography component='h2' variant='h5' fontWeight='bold' mb={1}>
                Before contacting us
              </Typography>
              <Typography color='text.secondary'>
                If something isn&apos;t working, try closing and reopening the app and checking that
                your device is connected to the internet. If the issue continues, email us with a
                short description and we&apos;ll get back to you.
              </Typography>
            </Box>

            <Divider />
            <Typography variant='body2' color='text.secondary'>
              Read the <Link href='/sipwrite/privacy'>SipWrite AI Privacy Policy</Link>. For general
              inquiries, visit the <Link href='/contact'>SuruLab contact page</Link>.
            </Typography>
          </Stack>
        </Box>
      </>
    </Layout>
  );
}
