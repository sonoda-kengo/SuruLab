import MenuIcon from '@mui/icons-material/Menu';
import {
  AppBar,
  Box,
  Button,
  IconButton,
  Link as MuiLink,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { getSiteLocale, siteCopy } from 'features/i18n/site-copy';

export default function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const router = useRouter();
  const locale = getSiteLocale(router.locale);
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const nav = siteCopy[locale].nav;
  const links = [
    { href: '/work', label: nav.work },
    { href: '/about', label: nav.about },
    { href: '/blog', label: nav.notes },
    { href: '/contact', label: nav.contact },
  ];

  return (
    <AppBar
      position='sticky'
      elevation={0}
      color='transparent'
      sx={{
        color: 'text.primary',
        bgcolor: 'rgba(248, 247, 243, 0.92)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar
        disableGutters
        sx={{ minHeight: { xs: 68, md: 80 }, width: '100%', maxWidth: 1200, mx: 'auto', px: 3 }}
      >
        <Link href='/' locale={locale} aria-label='SuruLab home'>
          <Stack direction='row' alignItems='center' spacing={1.2}>
            <Box
              component='img'
              src='/logo/surulab-icon.svg'
              alt=''
              aria-hidden='true'
              sx={{ width: 40, height: 40, display: 'block' }}
            />
            <Typography variant='h6' component='span' fontWeight={700} letterSpacing='-0.04em'>
              SuruLab
            </Typography>
          </Stack>
        </Link>

        {isMobile ? (
          <Box ml='auto' display='flex' alignItems='center' gap={0.5}>
            <Button
              component={Link}
              href={router.asPath}
              locale={locale === 'en' ? 'ja' : 'en'}
              size='small'
              color='inherit'
              sx={{ minWidth: 44, fontWeight: 700, textTransform: 'none' }}
            >
              {locale === 'en' ? '日本語' : 'English'}
            </Button>
            <IconButton
              aria-label='Open navigation menu'
              aria-controls={menuAnchor ? 'site-navigation-menu' : undefined}
              aria-haspopup='true'
              onClick={(event) => setMenuAnchor(event.currentTarget)}
              color='inherit'
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id='site-navigation-menu'
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={() => setMenuAnchor(null)}
            >
              {links.map((item) => (
                <MenuItem key={item.href} onClick={() => setMenuAnchor(null)}>
                  <Link href={item.href} locale={locale} style={{ width: '100%' }}>
                    {item.label}
                  </Link>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        ) : (
          <Stack direction='row' alignItems='center' spacing={3} ml='auto'>
            {links.map((item) => (
              <MuiLink
                key={item.href}
                component={Link}
                href={item.href}
                locale={locale}
                underline='none'
                color='text.secondary'
                sx={{ fontSize: 14, fontWeight: 600, '&:hover': { color: 'text.primary' } }}
              >
                {item.label}
              </MuiLink>
            ))}
            <Button
              component={Link}
              href={router.asPath}
              locale={locale === 'en' ? 'ja' : 'en'}
              variant='outlined'
              size='small'
              color='inherit'
              sx={{ borderRadius: 99, px: 1.8, fontWeight: 700, textTransform: 'none' }}
            >
              {locale === 'en' ? '日本語' : 'English'}
            </Button>
          </Stack>
        )}
      </Toolbar>
    </AppBar>
  );
}
