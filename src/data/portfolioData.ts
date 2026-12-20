export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface GaugeMetric {
  id: string;
  label: string;
  value: string;
  numericValue?: number;
  type: 'circle' | 'ratio';
  focusArea: string;
  checks: string[];
}

export interface ApproachStep {
  id: string;
  title: string;
  icon: string;
  summary: string;
}

export interface CaseStudy {
  id: string;
  indexLabel: string;
  category: string;
  icon: string;
  title: string;
  description: string;
  challenge: string;
  workflowSteps: string[];
  outcomes: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  items: string[];
  colSpanClass: string;
  twoColumnList?: boolean;
}

export interface TechnologyCategory {
  id: string;
  title: string;
  icon: string;
  tools: string[];
  colSpanClass: string;
}

export interface ExperienceRole {
  id: string;
  title: string;
  period: string;
  icon: string;
  summary: string;
  responsibilities: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About Me', href: '#about', id: 'about' },
  { label: 'Case Studies', href: '#case-studies', id: 'case-studies' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Technology', href: '#technology', id: 'technology' },
  { label: 'Experience', href: '#experience', id: 'experience' },
];

export const PAGE_SPEED_METRICS: GaugeMetric[] = [
  {
    id: 'performance',
    label: 'Performance',
    value: '100',
    numericValue: 100,
    type: 'circle',
    focusArea: 'Loading speed, Core Web Vitals, and asset delivery',
    checks: [
      'Eliminate render-blocking CSS and JavaScript bundles',
      'Compress, size, and lazy-load images with proper aspect ratios',
      'Configure browser/server caching and stabilize layout shifts',
    ],
  },
  {
    id: 'accessibility',
    label: 'Accessibility',
    value: '100',
    numericValue: 100,
    type: 'circle',
    focusArea: 'Semantic structure, contrast, and keyboard navigation',
    checks: [
      'Ensure logical heading hierarchy and clear ARIA landmarks',
      'Verify text contrast ratios and visible focus indicators',
      'Confirm form labels, alt text, and tap targets across devices',
    ],
  },
  {
    id: 'best-practices',
    label: 'Best Practices',
    value: '100',
    numericValue: 100,
    type: 'circle',
    focusArea: 'Modern web standards, security, and runtime reliability',
    checks: [
      'Audit browser console errors, deprecated APIs, and plugin conflicts',
      'Verify HTTPS hygiene, security checks, and clean asset loading',
      'Validate cross-browser behavior and responsive layout stability',
    ],
  },
  {
    id: 'seo',
    label: 'SEO',
    value: '100',
    numericValue: 100,
    type: 'circle',
    focusArea: 'Crawlability, indexing signals, and structured metadata',
    checks: [
      'Review robots directives, sitemaps, and Search Console coverage',
      'Verify titles, meta descriptions, canonicals, and internal links',
      'Identify broken links, redirect chains, and crawl bottlenecks',
    ],
  },
  {
    id: 'agentic',
    label: 'Agentic Browsing',
    value: '3/3',
    type: 'ratio',
    focusArea: 'Machine-readable structure and reliable interactive flows',
    checks: [
      'Clear semantic HTML controls with descriptive accessible names',
      'Predictable navigation and resilient form submission feedback',
      'Clean DOM markup free of obstructive overlays or broken scripts',
    ],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    id: 'discover',
    title: 'Discover',
    icon: 'travel_explore',
    summary:
      'Review site goals, WordPress setup, hosting environment, plugins, and reported user pain points.',
  },
  {
    id: 'analyze',
    title: 'Analyze',
    icon: 'analytics',
    summary:
      'Inspect PageSpeed Insights, Search Console, error logs, and network waterfalls to isolate root causes.',
  },
  {
    id: 'implement',
    title: 'Implement',
    icon: 'build',
    summary:
      'Apply targeted fixes for assets, caching, metadata, theme templates, and plugin conflicts in staging first.',
  },
  {
    id: 'test',
    title: 'Test',
    icon: 'verified',
    summary:
      'Validate responsive layouts, lead-capture forms, tracking events, and performance across browsers.',
  },
  {
    id: 'monitor',
    title: 'Monitor',
    icon: 'monitoring',
    summary:
      'Track Core Web Vitals, indexing status, uptime, and maintenance updates for sustained reliability.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'performance',
    indexLabel: '01 · Performance',
    category: 'Performance',
    icon: 'speed',
    title: 'Website Performance Optimization',
    description:
      'Identifying performance bottlenecks, optimizing website assets, addressing render-blocking resources, and improving loading experiences.',
    challenge:
      'Heavy page builders, unoptimized media assets, and stacked third-party scripts frequently slow initial rendering and degrade Core Web Vitals on mobile connections.',
    workflowSteps: [
      'Benchmark baseline metrics with Google PageSpeed Insights and GTmetrix.',
      'Audit waterfall requests to pinpoint oversized images, fonts, and blocking CSS/JS.',
      'Implement caching rules, asset compression, script deferral, and image sizing.',
      'Re-test desktop and mobile layouts to ensure animations and forms remain intact.',
    ],
    outcomes: [
      'Cleaner critical rendering path and faster perceived load speed',
      'Reduced payload weight through image and asset optimization',
      'Consistent real-user responsiveness across mobile and desktop viewports',
    ],
  },
  {
    id: 'troubleshooting',
    indexLabel: '02 · Troubleshooting',
    category: 'Troubleshooting',
    icon: 'handyman',
    title: 'WordPress Troubleshooting & Maintenance',
    description:
      'Investigating plugin conflicts, resolving website errors, managing updates, maintaining backups, and ensuring website stability.',
    challenge:
      'Outdated themes, incompatible plugin updates, and silent PHP or JavaScript errors can disrupt layouts, checkout flows, and routine publishing workflows.',
    workflowSteps: [
      'Create a verified backup and reproduce the issue in a staging environment.',
      'Inspect WP_DEBUG logs, server error logs, and browser Developer Tools console.',
      'Isolate conflicting plugins or custom theme code and deploy safe patches.',
      'Roll out verified updates with post-deployment regression checks.',
    ],
    outcomes: [
      'Stable WordPress installations free of recurring conflict regressions',
      'Recoverable backup procedures and safer staging-first update workflows',
      'Ongoing security monitoring and predictable maintenance routines',
    ],
  },
  {
    id: 'technical-seo',
    indexLabel: '03 · Technical SEO',
    category: 'Technical SEO',
    icon: 'manage_search',
    title: 'Technical SEO & Website Health',
    description:
      'Identifying indexing issues, reviewing website structure, improving metadata implementation, and addressing technical factors that affect search engine visibility.',
    challenge:
      'Crawl errors, missing metadata, broken links, and confusing site architecture prevent search engines from discovering and indexing important service pages cleanly.',
    workflowSteps: [
      'Review Google Search Console indexing reports, coverage alerts, and sitemaps.',
      'Audit site hierarchy, internal linking patterns, canonical tags, and metadata.',
      'Coordinate remediation of broken links, redirect chains, and crawl blockers.',
      'Verify fixes in Search Console and monitor ongoing website health signals.',
    ],
    outcomes: [
      'Cleaner crawl paths and accurately indexed priority pages',
      'Consistent title, meta description, and structural tag coverage',
      'Fewer technical SEO warnings across routine site health audits',
    ],
  },
  {
    id: 'functionality',
    indexLabel: '04 · Functionality',
    category: 'Functionality',
    icon: 'fact_check',
    title: 'Website Functionality & Conversion Improvements',
    description:
      'Testing website forms, improving user interactions, troubleshooting lead capture functionality, and ensuring proper form submissions and tracking.',
    challenge:
      'Broken form integrations, missed CRM webhooks, and unresponsive mobile buttons quietly lose qualified inquiries without alerting site owners.',
    workflowSteps: [
      'Walk through primary user journeys across desktop, tablet, and mobile browsers.',
      'Submit end-to-end test leads and trace CRM, webhook, and email routing.',
      'Check GA4 event firing and resolve validation or JavaScript submission errors.',
      'Document working confirmation flows and monitor critical inquiry endpoints.',
    ],
    outcomes: [
      'Reliable lead capture forms and properly routed CRM submissions',
      'Accurate analytics tracking aligned with real user interactions',
      'Frictionless responsive navigation and interactive controls',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wordpress-dev',
    title: 'WordPress Development',
    icon: 'code',
    colSpanClass: 'lg:col-span-2',
    items: [
      'Website development and page building',
      'Elementor Pro implementation',
      'Theme customization and configuration',
      'Responsive website implementation',
      'Landing page development',
    ],
  },
  {
    id: 'performance-opt',
    title: 'Website Performance Optimization',
    icon: 'speed',
    colSpanClass: 'lg:col-span-2',
    items: [
      'Website speed audits',
      'Image and asset optimization',
      'Caching configuration',
      'CSS and JavaScript optimization',
      'Core Web Vitals assessment',
    ],
  },
  {
    id: 'technical-seo',
    title: 'Technical SEO',
    icon: 'manage_search',
    colSpanClass: 'lg:col-span-2',
    items: [
      'Website health audits',
      'Google Search Console monitoring',
      'Indexing and crawlability checks',
      'Metadata implementation',
      'Technical SEO issue identification',
    ],
  },
  {
    id: 'maintenance-support',
    title: 'Website Maintenance & Support',
    icon: 'handyman',
    colSpanClass: 'lg:col-span-3',
    twoColumnList: true,
    items: [
      'WordPress and plugin updates',
      'Website troubleshooting',
      'Plugin conflict investigation',
      'Website backups and restoration',
      'Security checks and monitoring',
    ],
  },
  {
    id: 'qa',
    title: 'Website Quality Assurance',
    icon: 'fact_check',
    colSpanClass: 'md:col-span-2 lg:col-span-3',
    twoColumnList: true,
    items: [
      'Website functionality testing',
      'Cross-browser and responsive testing',
      'Form and lead capture testing',
      'Broken link identification',
      'Website content and layout validation',
    ],
  },
];

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: 'cms-dev',
    title: 'CMS & Website Development',
    icon: 'web',
    colSpanClass: 'lg:col-span-2',
    tools: [
      'WordPress',
      'Elementor Pro',
      'Kadence Theme',
      'HTML5',
      'CSS3',
      'JavaScript',
    ],
  },
  {
    id: 'perf-seo',
    title: 'Performance & Technical SEO',
    icon: 'query_stats',
    colSpanClass: 'lg:col-span-2',
    tools: [
      'Google PageSpeed Insights',
      'Google Search Console',
      'Google Analytics 4',
      'GTmetrix',
      'Ahrefs',
      'SE Ranking',
    ],
  },
  {
    id: 'mgmt-security',
    title: 'Website Management & Security',
    icon: 'shield',
    colSpanClass: 'lg:col-span-2',
    tools: [
      'cPanel',
      'Sucuri',
      'WordPress backup & migration tools',
      'Staging environments',
      'WP_DEBUG & error logs',
    ],
  },
  {
    id: 'crm-automation',
    title: 'CRM, Automation & Marketing',
    icon: 'hub',
    colSpanClass: 'lg:col-span-3',
    tools: [
      'GoHighLevel',
      'Pipedrive CRM',
      'Zapier',
      'n8n',
      'Email marketing platforms',
    ],
  },
  {
    id: 'collab-dev',
    title: 'Collaboration & Development',
    icon: 'terminal',
    colSpanClass: 'md:col-span-2 lg:col-span-3',
    tools: [
      'GitHub',
      'Browser Developer Tools',
      'Quality assurance tools',
      'API & webhook integrations',
    ],
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'technical-specialist',
    title: 'Technical Specialist',
    period: 'November 2022 – June 2026',
    icon: 'speed',
    summary:
      'Responsible for supporting and maintaining multiple business websites, handling technical issues, and ensuring websites remained functional, reliable, and optimized.',
    responsibilities: [
      'Managed and maintained multiple WordPress websites.',
      'Investigated and resolved website functionality issues.',
      'Performed website performance checks and optimization.',
      'Conducted website updates, maintenance, and quality assurance.',
      'Troubleshot plugin conflicts and technical errors.',
      'Assisted with technical SEO and website health improvements.',
      'Supported landing page development and website content updates.',
      'Monitored website functionality, forms, and user interactions.',
    ],
  },
  {
    id: 'wordpress-developer',
    title: 'WordPress Developer',
    period: 'August 2020 – July 2022',
    icon: 'language',
    summary:
      'Focused on WordPress website development, customization, and implementation of responsive web experiences.',
    responsibilities: [
      'Developed and customized WordPress websites.',
      'Built and maintained website pages and layouts.',
      'Implemented responsive designs across devices.',
      'Customized themes and website functionality.',
      'Worked with website plugins and third-party integrations.',
      'Performed website testing and troubleshooting.',
      'Supported ongoing website improvements and maintenance.',
    ],
  },
];
