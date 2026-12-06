export type SiteLocale = 'en' | 'ja';

export const siteCopy = {
  en: {
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    home: {
      eyebrow: 'Software engineer · AI & SaaS · Amsterdam',
      title: 'I design and ship software from first brief to production.',
      intro:
        'From AI-powered products to dependable SaaS, I work across the full product lifecycle: understanding the problem, shaping the solution, and shipping software people can rely on.',
      primary: 'Explore selected work',
      secondary: 'Get in touch',
      availability: 'Available for freelance, contract, and full-time opportunities across Europe.',
      workEyebrow: 'Selected work',
      workTitle: 'A few things I’ve helped bring to life.',
      workText: 'Product engineering across AI, SaaS, and business software.',
      allWork: 'See all projects',
      experienceEyebrow: 'Experience',
      experienceTitle: 'Product thinking, engineering practice.',
      experienceText:
        'I partner with teams from early discovery through delivery and ongoing improvement.',
      aboutLink: 'More about me',
      contactEyebrow: 'Have a project in mind?',
      contactTitle: 'Let’s make it useful.',
      contactText: 'Tell me what you’re working on. I’m happy to talk through the problem.',
      email: 'Email Kengo',
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Projects with a clear purpose.',
      intro:
        'A selection of products and systems I’ve helped shape, build, and improve. Client work is described without confidential details.',
      experience: 'Career timeline',
      contact: 'Interested in working together?',
      contactLink: 'Let’s talk',
    },
    about: {
      eyebrow: 'About',
      title: 'Engineer by practice. Product-minded by habit.',
      intro:
        'I’m Kengo, a software engineer based in Amsterdam. I build AI-enabled applications, SaaS products, and business systems, and I enjoy working from the first problem statement through production and support.',
      focus: 'What I work on',
      focusText:
        'AI applications and agents · backend systems and APIs · web and mobile products · performance and reliability',
      approach: 'How I work',
      approachText:
        'I start by understanding the people and workflows behind a request, then make the scope concrete, deliver in small steps, and improve the product using real feedback.',
      education: 'Education',
      educationText: 'Tokyo Institute of Technology · BSc, Natural Sciences',
      educationFocus: 'Peptide engineering and molecular design',
      linkedin: 'View LinkedIn profile',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk about what you’re building.',
      intro:
        'I’m based in Amsterdam and open to freelance, contract, and full-time opportunities across Europe.',
      email: 'Email',
      location: 'Location',
      social: 'Elsewhere',
      linkedIn: 'LinkedIn profile',
    },
    detail: {
      back: 'All projects',
      role: 'Role',
      focus: 'What I worked on',
      stack: 'Tools and technology',
      contact: 'Discuss a project',
    },
  },
  ja: {
    nav: { work: '実績', about: 'プロフィール', contact: '連絡先' },
    home: {
      eyebrow: 'Software Engineer · AI & SaaS · Amsterdam',
      title: '課題の整理から、設計・開発・運用まで。',
      intro:
        'AIプロダクトや業務システムを、課題の整理から設計・開発・運用改善まで一貫して手がけています。',
      primary: 'プロジェクトを見る',
      secondary: 'お問い合わせ',
      availability: 'ヨーロッパを拠点に、業務委託・契約社員・正社員のご相談をお受けしています。',
      workEyebrow: '主な実績',
      workTitle: 'プロジェクト実績',
      workText: 'AI、SaaS、業務システムのプロダクト開発。',
      allWork: 'すべてのプロジェクト',
      experienceEyebrow: 'Experience',
      experienceTitle: '経験と取り組み',
      experienceText: '要件整理からリリース後の改善まで、チームと一緒に進めます。',
      aboutLink: 'プロフィール',
      contactEyebrow: '',
      contactTitle: '開発のご相談',
      contactText: '新規開発や既存システムの改善について、現在の状況やお困りのことをお聞かせください。',
      email: 'メールを送る',
    },
    work: {
      eyebrow: 'Selected work',
      title: 'プロジェクト実績',
      intro:
        '設計・開発・改善を担当したプロダクトやシステムを紹介します。クライアントワークは、機密情報に配慮して掲載しています。',
      experience: '職歴',
      contact: '開発のご相談',
      contactLink: 'お問い合わせ',
    },
    about: {
      eyebrow: 'About',
      title: 'プロダクトを、企画から実装まで。',
      intro:
        'Kengo Sonodaです。アムステルダムを拠点に、AIを活用したアプリ、SaaS、業務システムを開発しています。課題の整理から本番運用、改善まで関わることが好きです。',
      focus: '取り組んでいる領域',
      focusText: 'AIアプリ・エージェント · API・バックエンド · Web・モバイル · パフォーマンスと信頼性の向上',
      approach: '仕事の進め方',
      approachText:
        '利用者や業務の流れを理解してから要件と範囲を具体化し、小さくリリースして、実際のフィードバックをもとに改善します。',
      education: '学歴',
      educationText: '東京工業大学 · 理学士（自然科学）',
      educationFocus: 'ペプチド工学・分子設計を専攻',
      linkedin: 'LinkedInを見る',
    },
    contact: {
      eyebrow: 'Contact',
      title: '作りたいものについてお聞かせください。',
      intro:
        'アムステルダムを拠点に、業務委託・契約社員・正社員のご相談をお受けしています。',
      email: 'Email',
      location: '所在地',
      social: 'リンク',
      linkedIn: 'LinkedInを見る',
    },
    detail: {
      back: 'プロジェクト一覧',
      role: '担当',
      focus: '取り組んだこと',
      stack: '技術・ツール',
      contact: 'プロジェクトを相談する',
    },
  },
} satisfies Record<SiteLocale, Record<string, any>>;

export const getSiteLocale = (locale?: string): SiteLocale => (locale === 'ja' ? 'ja' : 'en');
