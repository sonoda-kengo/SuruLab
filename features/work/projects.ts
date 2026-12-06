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
    slug: 'oranda-hiroba',
    category: { en: 'Community platform · The Netherlands', ja: 'コミュニティプラットフォーム · オランダ' },
    period: { en: '2026 —', ja: '2026年 —' },
    title: { en: 'Oranda Hiroba', ja: 'オランダひろば' },
    summary: {
      en: 'A community bulletin board for people in the Netherlands, with category, region, and keyword search, posting, and photo sharing.',
      ja: 'オランダ在住者向けの掲示板。カテゴリ・地域・キーワード検索、投稿、写真共有に対応。',
    },
    role: { en: 'Product design & full-stack engineering', ja: 'プロダクト設計・フルスタック開発' },
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'PostgreSQL', 'Supabase Storage', 'Docker', 'Vercel'],
    highlights: {
      en: [
        'Built a searchable bulletin board with category and region filters, sorting, and post details.',
        'Implemented post creation, editing, closing, and deletion, with photo uploads to private storage.',
        'Set up database migrations and staged and production deployment workflows.',
      ],
      ja: [
        'カテゴリ・地域・キーワードで絞り込める掲示板と、並び替え・投稿詳細を実装。',
        '投稿の作成・編集・終了・削除と、非公開ストレージへの写真アップロードを開発。',
        'データベースのマイグレーションと、ステージング・本番のデプロイ手順を整備。',
      ],
    },
  },
  {
    slug: 'ai-workflows',
    category: {
      en: 'AI engineering · Contrea, Inc. · Contract',
      ja: 'AIエンジニアリング · Contrea, Inc. · Contract',
    },
    period: { en: 'Apr 2026 —', ja: '2026年4月 —' },
    title: { en: 'Video production AI workflows', ja: '動画制作AIワークフロー' },
    summary: {
      en: 'An AI-powered video production platform with Mastra agents and workflows, a Nuxt interface, and cloud-backed data and media services.',
      ja: 'Mastraのエージェントとワークフロー、Nuxtの画面、クラウド上のデータ・メディア基盤を備えた動画制作プラットフォーム。',
    },
    role: {
      en: 'Full Stack / AI Engineer · Mastra agent development',
      ja: 'Full Stack / AI Engineer · Mastraを使ったAIエージェント開発',
    },
    stack: [
      'Nuxt',
      'Vue 3',
      'TypeScript',
      'Mastra',
      'OpenAI API',
      'Google Cloud Vertex AI',
      'PostgreSQL',
      'Prisma',
      'Google Cloud Storage',
      'Google Cloud Tasks',
      'Firebase Auth',
    ],
    highlights: {
      en: [
        'Building AI agents with Mastra to automate multi-step internal workflows (since April 2026).',
        'Mapping stakeholder needs and business processes into practical agent workflows.',
        'Connecting agent orchestration, internal knowledge search, APIs, and web interfaces.',
        "Contributed to the development of Contrea's healthcare video production AI agent platform, which won the Grand Prize at Google Cloud Japan's 6th AI Agent Case Study Awards (2026).",
      ],
      ja: [
        '2026年4月からMastraを使ったAIエージェントを開発し、複数ステップの社内業務を自動化。',
        '関係者へのヒアリングと業務分析をもとに、実用的なエージェントフローを設計。',
        'エージェントのオーケストレーション、社内ナレッジ検索、API、Web画面を連携。',
        'Contreaの医療動画制作AIエージェントプラットフォームの開発に参加。同プラットフォームはGoogle Cloud Japan主催「第6回 AI Agent Case Study Awards」（2026年）でGrand Prizeを受賞。',
      ],
    },
  },
  {
    slug: 'meeting-document-assistant',
    category: { en: 'AI product · Kiei, Inc. · Contract', ja: 'AIプロダクト · 株式会社Kiei · Contract' },
    period: { en: 'Nov 2024 — Dec 2025', ja: '2024年11月 — 2025年12月' },
    title: { en: 'Meeting and document assistant', ja: '議事録・書類作成支援システム' },
    summary: {
      en: 'A web application for managing meeting minutes, interview sheets, and legal-advice records, with audio transcription and AI-assisted minutes generation.',
      ja: '議事録・ヒアリングシート・法律相談記録を管理し、音声文字起こしとAIによる議事録作成を支援するWebアプリケーション。',
    },
    role: { en: 'Product Manager', ja: 'Product Manager' },
    stack: [
      'Next.js', 'React', 'TypeScript', 'Material UI', 'Firebase Auth', 'Cloud Firestore',
      'Cloud Storage', 'Cloud Functions', 'Python', 'Node.js', 'OpenAI API', 'LangChain',
      'Google Cloud Tasks', 'FFmpeg',
    ],
    highlights: {
      en: [
        'Built workflows to upload, review, edit, and manage meeting, interview, and legal-advice records.',
        'Implemented audio transcription and speaker separation, then generated structured minutes with OpenAI.',
        'Connected asynchronous audio processing with Cloud Tasks, Cloud Functions, Firestore, and Cloud Storage.',
      ],
      ja: [
        '会議・ヒアリング・法律相談の記録をアップロード、確認、編集、管理する機能を開発。',
        '音声の文字起こしと話者分離を実装し、OpenAIを使って構造化された議事録を生成。',
        'Cloud Tasks、Cloud Functions、Firestore、Cloud Storageを連携し、音声処理を非同期化。',
      ],
    },
  },
  {
    slug: 'hotel-operations',
    category: { en: 'SaaS · Hotel operations · Sourcemaker', ja: 'SaaS · ホテル運用 · Sourcemaker' },
    period: { en: 'Nov 2022 — Dec 2025', ja: '2022年11月 — 2025年12月' },
    title: { en: 'Hotel operations platform', ja: 'ホテル運用プラットフォーム' },
    summary: {
      en: 'A hotel operations SaaS for coordinating room cleaning and day-to-day workflows.',
      ja: '客室清掃の進捗や日々の業務フローを管理するホテル向けSaaS。',
    },
    role: { en: 'Backend engineer · Contract', ja: 'Backend engineer · Contract' },
    stack: ['Python', 'Django', 'MySQL', 'Redis', 'Docker', 'AWS'],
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
    category: { en: 'AEC · CAD / BIM · CAPA Inc.', ja: '建設・建築 · CAD / BIM · CAPA Inc.' },
    period: { en: 'Jun 2020 — Mar 2023', ja: '2020年6月 — 2023年3月' },
    title: { en: 'Tools for architecture and construction', ja: '建築・建設業界向けの業務ツール' },
    summary: {
      en: 'Web and desktop systems for architecture, engineering, and construction workflows, including CAD and BIM-related tools.',
      ja: 'CAD・BIM関連を含む、建築・エンジニアリング・建設業務向けのWeb・デスクトップシステム。',
    },
    role: {
      en: 'Backend engineer · Software engineering intern',
      ja: 'Backend engineer · ソフトウェアエンジニアインターン',
    },
    stack: ['React', 'JavaScript', 'PHP', 'C#', 'CAD / BIM', 'Serverless'],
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
