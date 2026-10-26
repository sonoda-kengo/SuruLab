import type { SiteLocale } from 'features/i18n/site-copy';

export interface Project {
  slug: string;
  category: { en: string; ja: string };
  period: { en: string; ja: string };
  title: { en: string; ja: string };
  summary: { en: string; ja: string };
  role: { en: string; ja: string };
  stack: string[];
  highlights: { en: string[]; ja: string[] };
}

export const projects: Project[] = [
  {
    slug: 'sipwrite',
    category: { en: 'Personal product · iPad', ja: '個人プロダクト · iPad' },
    period: { en: '2026 —', ja: '2026年 —' },
    title: { en: 'SipWrite', ja: 'SipWrite' },
    summary: {
      en: 'An English writing coach that combines a local-first diary, Apple Pencil input, and optional AI feedback.',
      ja: '日記、Apple Pencilでの手書き、必要な時だけ使えるAI添削を組み合わせた英語学習アプリ。',
    },
    role: { en: 'Product design & engineering', ja: 'プロダクト設計・開発' },
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'PencilKit',
      'SQLite',
      'Hono',
      'Supabase',
      'OpenAI / Groq',
    ],
    highlights: {
      en: [
        'Designed local-first journaling so entries and editable handwriting stay on the device.',
        'Built a PencilKit handwriting module and an on-device recognition flow.',
        'Made AI correction an explicit action, with a server-side quota and provider boundary.',
      ],
      ja: [
        '日記と編集可能な手書きデータを端末に保存する、ローカルファーストの構成を設計。',
        'PencilKitの手書き入力モジュールと、端末上での文字認識フローを実装。',
        'AI添削をユーザーが明示的に実行する設計にし、サーバー側で利用上限とAI事業者との境界を管理。',
      ],
    },
  },
  {
    slug: 'ai-workflows',
    category: { en: 'AI engineering · Freelance', ja: 'AIエンジニアリング · Freelance' },
    period: { en: '2026 —', ja: '2026年 —' },
    title: { en: 'Knowledge search & AI workflows', ja: '社内ナレッジ検索とAIワークフロー' },
    summary: {
      en: 'Mastra-powered AI agents that automate internal workflows, supported by semantic search over company knowledge.',
      ja: 'Mastraを使ったAIエージェントで業務フローを自動化し、社内ナレッジのセマンティック検索と連携。',
    },
    role: {
      en: 'Full Stack / AI Engineer · Mastra agent development',
      ja: 'Full Stack / AI Engineer · Mastraを使ったAIエージェント開発',
    },
    stack: [
      'Python',
      'FastAPI',
      'Azure AI Search',
      'Next.js',
      'TypeScript',
      'Mastra',
      'OpenAI / Azure OpenAI',
    ],
    highlights: {
      en: [
        'Building AI agents with Mastra to automate multi-step internal workflows (since April 2026).',
        'Mapping stakeholder needs and business processes into practical agent workflows.',
        'Connecting agent orchestration, internal knowledge search, APIs, and web interfaces.',
      ],
      ja: [
        '2026年4月からMastraを使ったAIエージェントを開発し、複数ステップの社内業務を自動化。',
        '関係者へのヒアリングと業務分析をもとに、実用的なエージェントフローを設計。',
        'エージェントのオーケストレーション、社内ナレッジ検索、API、Web画面を連携。',
      ],
    },
  },
  {
    slug: 'building-data-assistant',
    category: { en: 'Business application', ja: '業務アプリケーション' },
    period: { en: '2024 — 2025', ja: '2024 — 2025' },
    title: { en: 'Building data input assistant', ja: '建物情報の入力支援アプリ' },
    summary: {
      en: 'A web application that helps teams enter and verify structured information about buildings.',
      ja: '建物の基本情報を効率よく入力し、内容を確認できるWebアプリケーション。',
    },
    role: {
      en: 'Product manager · Full-stack engineer',
      ja: 'プロダクトマネージャー · Full-stack engineer',
    },
    stack: ['Next.js', 'TypeScript', 'Material UI', 'SWR', 'Django', 'MySQL', 'Docker'],
    highlights: {
      en: [
        'Turned data-entry requirements into a clear, guided user experience.',
        'Implemented validation and review flows to catch incomplete or inconsistent inputs.',
        'Worked across the frontend, backend API, and delivery planning.',
      ],
      ja: [
        '情報入力の要件を、迷わず進められる画面と操作に整理。',
        '入力漏れや不整合を見つけるためのバリデーションと確認フローを実装。',
        'フロントエンド、バックエンドAPI、リリース計画を横断して担当。',
      ],
    },
  },
  {
    slug: 'hotel-operations',
    category: { en: 'SaaS · Hotel operations', ja: 'SaaS · ホテル運用' },
    period: { en: '2022 — 2025', ja: '2022 — 2025' },
    title: { en: 'Hotel operations platform', ja: 'ホテル運用プラットフォーム' },
    summary: {
      en: 'A hotel operations SaaS for coordinating room cleaning and day-to-day workflows.',
      ja: '客室清掃の進捗や日々の業務フローを管理するホテル向けSaaS。',
    },
    role: { en: 'Backend engineer', ja: 'Backend engineer' },
    stack: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    highlights: {
      en: [
        'Designed data models and APIs for new operational features.',
        'Improved performance through query tuning, caching, and load testing.',
        'Supported group reservations, notifications, and automated regression coverage.',
      ],
      ja: [
        '新しい業務機能に必要なデータモデルとAPIを設計・実装。',
        'クエリ改善、キャッシュ、負荷テストを通じてパフォーマンスを改善。',
        '団体予約、通知、自動回帰テストの整備にも対応。',
      ],
    },
  },
  {
    slug: 'aec-tools',
    category: { en: 'AEC · CAD / BIM', ja: '建設・建築 · CAD / BIM' },
    period: { en: '2020 — 2023', ja: '2020 — 2023' },
    title: { en: 'Tools for architecture and construction', ja: '建築・建設業界向けの業務ツール' },
    summary: {
      en: 'Web and desktop systems for architecture, engineering, and construction workflows, including CAD and BIM-related tools.',
      ja: 'CAD・BIM関連を含む、建築・エンジニアリング・建設業務向けのWeb・デスクトップシステム。',
    },
    role: {
      en: 'Backend engineer · Software engineering intern',
      ja: 'Backend engineer · ソフトウェアエンジニアインターン',
    },
    stack: ['React', 'JavaScript', 'PHP', 'C#', 'Laravel', '3D visualization'],
    highlights: {
      en: [
        'Built web applications and browser-based tools for construction workflows.',
        'Contributed to dashboards for project management and 3D data visualization.',
        'Started with C# development training before joining a web engineering team.',
      ],
      ja: [
        '建設業務で使われるWebアプリケーションやブラウザーツールを開発。',
        'プロジェクト管理ダッシュボードや3Dデータの可視化に参加。',
        'C#の開発研修を経て、Webエンジニアリングチームに参加。',
      ],
    },
  },
];

export const projectText = (project: Project, locale: SiteLocale) => ({
  period: project.period[locale],
  category: project.category[locale],
  title: project.title[locale],
  summary: project.summary[locale],
  role: project.role[locale],
  highlights: project.highlights[locale],
});
