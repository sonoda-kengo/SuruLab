import { ArrowOutward } from '@mui/icons-material';
import { Box, Chip, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import type { SiteLocale } from 'features/i18n/site-copy';
import { Project, projectText } from 'features/work/projects';

interface ProjectCardProps {
  project: Project;
  locale: SiteLocale;
}

export function ProjectCard({ project, locale }: ProjectCardProps) {
  const text = projectText(project, locale);

  return (
    <Box
      component={Link}
      href={`/work/${project.slug}`}
      locale={locale}
      sx={{
        display: 'block',
        color: 'inherit',
        border: '1px solid',
        borderColor: 'divider',
        borderLeft: '3px solid',
        borderLeftColor: 'secondary.main',
        borderRadius: 2,
        bgcolor: 'rgba(255,255,255,0.42)',
        px: { xs: 2, md: 3 },
        py: { xs: 2.5, md: 3 },
        mb: 1.5,
        '&:hover .project-arrow': { transform: 'translate(3px, -3px)', color: 'secondary.main' },
        '&:hover .project-title': { color: 'secondary.main' },
      }}
    >
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 1.2, md: 3 }}>
        <Box sx={{ width: { md: 234 }, minWidth: { md: 234 }, flexShrink: 0, pt: 0.4 }}>
          <Typography variant='overline' color='text.secondary' letterSpacing={1}>
            {text.period}
          </Typography>
          <Typography variant='caption' display='block' color='text.secondary'>
            {text.category}
          </Typography>
        </Box>
        <Box flex={1}>
          <Stack direction='row' alignItems='flex-start' justifyContent='space-between' gap={2}>
            <Typography
              className='project-title'
              variant='h5'
              fontWeight={700}
              sx={{ transition: 'color 160ms ease' }}
            >
              {text.title}
            </Typography>
            <ArrowOutward
              className='project-arrow'
              sx={{ transition: 'all 160ms ease', color: 'text.secondary' }}
            />
          </Stack>
          <Typography color='text.secondary' sx={{ mt: 1, maxWidth: 680, lineHeight: 1.7 }}>
            {text.summary}
          </Typography>
          <Stack direction='row' flexWrap='wrap' gap={0.8} mt={2}>
            {project.stack.slice(0, 5).map((technology) => (
              <Chip
                key={technology}
                label={technology}
                size='small'
                variant='outlined'
                sx={{ borderColor: 'divider', bgcolor: 'rgba(255,255,255,0.48)', fontSize: 12 }}
              />
            ))}
            {project.stack.length > 5 && (
              <Chip
                label={`+${project.stack.length - 5}`}
                size='small'
                variant='outlined'
                sx={{ borderColor: 'divider' }}
              />
            )}
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}
