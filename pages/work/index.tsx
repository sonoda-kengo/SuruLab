import ArrowForward from '@mui/icons-material/ArrowForward';
import { Box, Grid, Link as MuiLink, Stack, Typography } from '@mui/material';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from 'components/layout';
import { ProjectCard } from 'components/work/project-card';
import { getSiteLocale, siteCopy } from 'features/i18n/site-copy';
import { projects } from 'features/work/projects';

const career: Record<
  'en' | 'ja',
  {
    period: string;
    company: string;
    place: string;
    roles: { period: string; title: string; details?: string[] }[];
  }[]
> = {
  en: [
    {
      period: 'Apr 2026 — Present',
      company: 'Freelance',
      place: 'Amsterdam · Remote',
      roles: [
        {
          period: 'Apr 2026 — Present',
          title: 'Full Stack / AI Engineer',
          details: [
            'Led internal AI agent development from requirements gathering through production deployment.',
            'Used stakeholder interviews and process analysis to define requirements and automation opportunities.',
            'Designed Mastra agent workflows, set scope and priorities, and iterated based on user feedback.',
          ],
        },
      ],
    },
    {
      period: 'Nov 2022 — Dec 2025',
      company: 'Freelance',
      place: 'Tokyo · Hybrid',
      roles: [
        {
          period: 'Nov 2024 — Dec 2025',
          title: 'Product Manager',
          details: [
            'Led end-to-end software delivery, from requirements through maintenance and support.',
            'Managed client communication, project plans, delivery schedules, and stakeholder expectations.',
            'Designed and built backend systems with Python, FastAPI, and PostgreSQL; coordinated releases and operations.',
          ],
        },
        {
          period: 'Nov 2022 — Dec 2025',
          title: 'Backend Engineer',
          details: [
            'Built backend systems and REST APIs for a hotel operations platform.',
            'Worked on database design, performance, automated tests, group reservations, notifications, and operational workflows.',
            'Stack: Python, Django, PostgreSQL, Redis, Docker, and AWS.',
          ],
        },
      ],
    },
    {
      period: 'Apr 2021 — Mar 2023',
      company: 'capa',
      place: 'Tokyo',
      roles: [
        {
          period: 'Apr 2021 — Mar 2023',
          title: 'Backend Engineer · Full-time',
          details: [
            'Developed web applications and CAD/BIM-related systems for the architecture, engineering, and construction industry.',
            'Built PHP and JavaScript applications, browser-based 3D data tools, and React dashboards for construction project management.',
          ],
        },
      ],
    },
    {
      period: 'Jun 2020 — Mar 2021',
      company: 'capa',
      place: 'Tokyo',
      roles: [{ period: 'Jun 2020 — Mar 2021', title: 'Junior Software Engineer Internship' }],
    },
  ],
  ja: [
    {
      period: '2026年4月 — 現在',
      company: 'Freelance',
      place: 'Amsterdam · Remote',
      roles: [
        {
          period: '2026年4月 — 現在',
          title: 'Full Stack / AI Engineer',
          details: [
            '要件整理から本番導入まで、社内向けAIエージェントの開発を主導。',
            '関係者へのヒアリングと業務分析を通じて、要件とAIによる自動化の機会を特定。',
            'Mastraでエージェントフローを設計し、スコープや優先順位を決め、利用者のフィードバックをもとに改善。',
          ],
        },
      ],
    },
    {
      period: '2022年11月 — 2025年12月',
      company: 'Freelance',
      place: 'Tokyo · Hybrid',
      roles: [
        {
          period: '2024年11月 — 2025年12月',
          title: 'Product Manager',
          details: [
            '要件整理から開発、保守まで、ソフトウェア開発プロジェクトを主導。',
            '顧客との連絡、計画・納期管理、関係者との調整を担当。',
            'Python、FastAPI、PostgreSQLによるバックエンド設計・実装と、リリース後の運用支援を担当。',
          ],
        },
        {
          period: '2022年11月 — 2025年12月',
          title: 'Backend Engineer',
          details: [
            'ホテル運用プラットフォームのバックエンドとREST APIを開発。',
            'データベース設計、性能改善、自動テスト、団体予約、通知、運用フローを担当。',
            '技術スタック：Python、Django、PostgreSQL、Redis、Docker、AWS。',
          ],
        },
      ],
    },
    {
      period: '2021年4月 — 2023年3月',
      company: 'capa',
      place: 'Tokyo',
      roles: [
        {
          period: '2021年4月 — 2023年3月',
          title: 'Backend Engineer · Full-time',
          details: [
            '建築・エンジニアリング・建設分野のWebアプリやCAD／BIM関連システムを開発。',
            'PHP・JavaScriptのWebアプリ、3Dデータのブラウザー表示機能、施工管理用Reactダッシュボードを開発。',
          ],
        },
      ],
    },
    {
      period: '2020年6月 — 2021年3月',
      company: 'capa',
      place: 'Tokyo',
      roles: [{ period: '2020年6月 — 2021年3月', title: 'Junior Software Engineer Internship' }],
    },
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
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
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
                {career[locale].map(({ period, company, place, roles }) => (
                  <Stack
                    key={`${period}-${company}`}
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={{ xs: 0.5, sm: 2 }}
                    sx={{ py: 2, borderBottom: '1px solid', borderColor: 'divider' }}
                  >
                    <Typography variant='body2' color='text.secondary' sx={{ minWidth: 160 }}>
                      {period}
                    </Typography>
                    <Stack flex={1} spacing={1.2}>
                      {roles.map((role) => (
                        <Box key={`${role.period}-${role.title}`}>
                          {roles.length > 1 && (
                            <Typography variant='caption' color='text.secondary'>
                              {role.period}
                            </Typography>
                          )}
                          <Typography fontWeight={700}>{role.title}</Typography>
                          {role.details && (
                            <Box component='ul' sx={{ pl: 2.2, my: 0.75, color: 'text.secondary' }}>
                              {role.details.map((detail) => (
                                <Typography
                                  component='li'
                                  variant='body2'
                                  key={detail}
                                  sx={{ mb: 0.35, lineHeight: 1.6 }}
                                >
                                  {detail}
                                </Typography>
                              ))}
                            </Box>
                          )}
                        </Box>
                      ))}
                      <Typography variant='body2' color='text.secondary'>
                        {company} · {place}
                      </Typography>
                    </Stack>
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
