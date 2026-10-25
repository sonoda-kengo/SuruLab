import { Box, Divider, Link as MuiLink, Stack, Typography } from '@mui/material';
import Head from 'next/head';
import Link from 'next/link';
import Layout from 'components/layout';

const sectionSx = { mb: 4 };

export default function SipWritePrivacy() {
  return (
    <Layout>
      <>
        <Head>
          <title>SipWrite AI Privacy Policy | SuruLab</title>
          <meta
            name='description'
            content='Learn how SipWrite AI handles submitted writing, service data, and privacy requests.'
          />
        </Head>
        <Box sx={{ maxWidth: 800, mx: 'auto', py: { xs: 5, md: 9 } }}>
          <Typography variant='overline' color='text.secondary' letterSpacing={2}>
            SURULAB · PRIVACY
          </Typography>
          <Typography component='h1' variant='h3' fontWeight='bold' sx={{ mt: 1, mb: 1 }}>
            SipWrite AI Privacy Policy
          </Typography>
          <Typography color='text.secondary' sx={{ mb: 5 }}>
            Effective date: October 25, 2026
          </Typography>

          <Typography sx={sectionSx}>
            This policy explains how SuruLab (“we,” “us,” or “our”) handles information when you
            use SipWrite AI. If you have questions or want to make a privacy request, contact us at{' '}
            <MuiLink href='mailto:surulab.inc@gmail.com'>surulab.inc@gmail.com</MuiLink>.
          </Typography>

          <Stack spacing={3}>
            <Box>
              <Typography component='h2' variant='h5' fontWeight='bold' mb={1}>
                Information we handle
              </Typography>
              <Typography color='text.secondary' paragraph>
                When you ask SipWrite AI to review or improve writing, the text and instructions you
                submit, along with the generated response, are processed to provide that feature.
                Please do not submit sensitive personal information that is not needed for your
                request.
              </Typography>
              <Typography color='text.secondary' paragraph>
                We may also process basic service and technical information needed to operate the
                app, such as a pseudonymous app or request identifier, request time, and technical
                logs. If you email support, we receive the email address and the information you
                choose to include in your message.
              </Typography>
            </Box>

            <Box>
              <Typography component='h2' variant='h5' fontWeight='bold' mb={1}>
                How information is used and shared
              </Typography>
              <Typography color='text.secondary' paragraph>
                Submitted writing is sent to SipWrite AI&apos;s service for processing. To generate
                suggestions, the relevant text may be shared with third-party AI service providers
                acting on our behalf. Those providers process it to return the requested result and
                under their applicable terms and privacy practices.
              </Typography>
              <Typography color='text.secondary' paragraph>
                We use service and technical information to provide the app, protect it from abuse,
                diagnose problems, and respond to support requests. We do not sell your personal
                information or use your submitted writing for advertising.
              </Typography>
            </Box>

            <Box>
              <Typography component='h2' variant='h5' fontWeight='bold' mb={1}>
                Storage and retention
              </Typography>
              <Typography color='text.secondary' paragraph>
                Writing history saved by the app is stored locally on your device. Service-side
                request and technical records are retained only for as long as reasonably needed to
                provide and secure the service, troubleshoot issues, and meet legal obligations;
                they are then deleted or de-identified according to our operational retention
                practices.
              </Typography>
              <Typography color='text.secondary'>
                To request deletion of information associated with a support email or service
                request, contact us at the address below. We may retain information where required
                by law or needed to resolve security, fraud, or service integrity issues.
              </Typography>
            </Box>

            <Box>
              <Typography component='h2' variant='h5' fontWeight='bold' mb={1}>
                Your choices and children&apos;s privacy
              </Typography>
              <Typography color='text.secondary' paragraph>
                You can avoid submitting text to the service by not using the AI review feature, and
                you can remove locally stored writing history using the app&apos;s available
                controls or by deleting the app. You may also contact us with questions or requests
                about your information.
              </Typography>
              <Typography color='text.secondary'>
                SipWrite AI is not intended for children under 13, and we do not knowingly collect
                personal information from children under 13.
              </Typography>
            </Box>

            <Box>
              <Typography component='h2' variant='h5' fontWeight='bold' mb={1}>
                Changes and contact
              </Typography>
              <Typography color='text.secondary'>
                We may update this policy as the app or its data practices change. The current
                version will be posted on this page. Contact{' '}
                <MuiLink href='mailto:surulab.inc@gmail.com'>surulab.inc@gmail.com</MuiLink> for
                privacy questions or requests.
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ my: 4 }} />
          <Typography variant='body2' color='text.secondary'>
            Need help with the app? Visit <Link href='/sipwrite/support'>SipWrite AI Support</Link>.
          </Typography>
        </Box>
      </>
    </Layout>
  );
}
