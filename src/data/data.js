// All site content lives here. Source of truth: Pritam's Flutter CV (Oct 2026),
// plus TurfBuddie (added Nov 2026, not on the CV yet).
const base = import.meta.env.BASE_URL;

export const personalInfo = {
  name: 'Pritam Lambade',
  role: 'Flutter Developer',
  location: 'Ratnagiri, Maharashtra',
  email: 'pritamlambade@gmail.com',
  phone: '+91 8600429659',
  github: 'https://github.com/Pritam-Akatsuki',
  linkedin: 'https://www.linkedin.com/in/pritam-lambade-7996b420a/',
  hackerrank: 'https://www.hackerrank.com/profile/pritamlambade',
  instagram: 'https://www.instagram.com/_noname.2001/',
  resume: `${base}Pritam_Lambade_Resume.pdf`,
  photo: `${base}profile.jpg`,
  current: { role: 'Flutter Developer', company: 'WebOcto' },
};

export const stats = [
  { value: '3+', label: 'years building software' },
  { value: '5', label: 'Flutter apps built for Android & iOS' },
  { value: '4', label: 'stores released to: Google Play & the App Store' },
];

export const about = {
  paragraphs: [
    "I'm a Flutter developer who cares about the parts of an app people actually touch: a cart that doesn't forget your order, a payment that tells you what went wrong, a list that scrolls smoothly on a cheap phone.",
    "Over the last three years I've built apps for job search, employee benefits, food delivery, sales teams and turf booking, and taken them through signed builds and store releases. Before Flutter I worked on Angular and SAP Spartacus storefronts, so I'm comfortable on the web side of a product too.",
  ],
  facts: [
    { label: 'Based in', value: 'Ratnagiri, Maharashtra, India' },
    { label: 'Currently', value: 'Flutter Developer at WebOcto' },
    { label: 'Education', value: 'B.E., University of Mumbai' },
    { label: 'Languages', value: 'English, Hindi, Marathi' },
  ],
};

// `screen` picks the code-drawn UI illustration in components/illustrations.
export const projects = [
  {
    id: 'alpha-jobs',
    name: 'Alpha Jobs',
    kind: 'Job search & recruitment app',
    platforms: 'Android · iOS',
    screen: 'jobs',
    tint: 'blue',
    summary:
      'One app for two audiences: job seekers who search, save and apply, and employers who review applicants and their CVs.',
    highlights: [
      'Built job search, job details, saved jobs, applications, authentication and profile features.',
      'Developed employer screens for applicant listings, CV access and contact details.',
      'Implemented Android App Links and deep linking, and met Google Play compliance requirements.',
      'Added English and Greek localization and shipped Play Store releases after functional testing.',
      'Integrated REST APIs for jobs, accounts and applications.',
    ],
    stack: ['Flutter', 'Dart', 'REST APIs', 'Deep linking', 'Localization', 'WebView'],
  },
  {
    id: 'perks-and-more',
    name: 'Perks & More',
    kind: 'Employee benefits app',
    platforms: 'Android · iOS',
    screen: 'perks',
    tint: 'amber',
    summary:
      'Employee discounts with virtual membership cards, live expiry countdowns and redemption online or in-store.',
    highlights: [
      'Built offer listings, expiry countdowns and offer status handling.',
      'Developed virtual membership cards and online / in-store redemption workflows.',
      'Integrated Supabase and REST APIs for profiles, support tickets, attachment uploads and account deletion.',
      'Added light and dark themes with a persistent user preference.',
      'Used Crashlytics to track down and fix crashes before Android production releases.',
    ],
    stack: ['Flutter', 'Supabase', 'REST APIs', 'Firebase Crashlytics', 'Theming'],
  },
  {
    id: 'suco',
    name: 'SUCO',
    kind: 'Food delivery app',
    platforms: 'Android · iOS',
    screen: 'food',
    tint: 'green',
    summary:
      'A complete ordering flow (browse, cart, checkout, pay) built to stay fast on large menus and recover gracefully when a payment fails.',
    highlights: [
      'Built product listing, category filters, cart and order placement end to end.',
      'Kept cart and order status in sync across screens in real time with Provider.',
      'Integrated Razorpay with full success, failure and retry handling.',
      'Implemented authentication with session persistence and order history.',
      'Used ListView.builder and reusable widgets for smooth scrolling on large catalogs.',
    ],
    stack: ['Flutter', 'Provider', 'Razorpay', 'Firebase', 'REST APIs'],
  },
  {
    id: 'recally',
    name: 'Recally',
    kind: 'CRM for sales teams',
    platforms: 'Android · iOS',
    screen: 'crm',
    tint: 'violet',
    summary:
      'A pocket CRM for leads and follow-ups, so a sales team always knows who to call next.',
    highlights: [
      'Built lead creation, status tracking and lead details.',
      'Developed follow-up and notes features to log conversations and plan next actions.',
      'Implemented notification reminders for scheduled follow-ups and pending leads.',
      'Created an analytics screen with lead and follow-up insights.',
      'Managed state with Provider; built profile and settings screens with REST API integration.',
    ],
    stack: ['Flutter', 'Provider', 'Notifications', 'REST APIs', 'Firebase'],
  },
  {
    id: 'turfbuddie',
    name: 'TurfBuddie',
    kind: 'Turf slot booking app',
    platforms: 'Android · iOS',
    screen: 'turf',
    tint: 'teal',
    summary:
      'Find a turf nearby on the map, pick a free slot, pay with a Razorpay split payment, and book a trial session with a coach, all in one app.',
    highlights: [
      'Built the user-facing booking flow, from finding a turf to a confirmed slot.',
      'Added a map view so players can discover turfs near them.',
      'Integrated Razorpay split payments at checkout.',
      'Built trial-session booking with training coaches.',
    ],
    stack: ['Flutter', 'Razorpay', 'Split payments', 'Maps', 'REST APIs'],
  },
];

export const otherProjects = [
  {
    name: 'SAP Spartacus eCommerce',
    kind: 'Enterprise storefront · Web',
    description:
      'Dynamic Unit-of-Measure selection on product and cart pages, rendered per site with BaseSiteService. Custom OnPush components, lazy-loaded modules and extended Spartacus core services via DI.',
    stack: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Spartacus'],
  },
  {
    name: 'Gym Management System',
    kind: 'Membership admin · Web',
    description:
      'Member enrollment, plan assignment and a renewal dashboard for active, expiring and expired memberships, with automatic WhatsApp reminders before a plan runs out.',
    stack: ['React', 'TypeScript', 'Spring Boot', 'MySQL', 'WhatsApp API'],
  },
  {
    name: 'Sales Forecasting & Purchase Reminders',
    kind: 'Machine learning · Academic',
    description:
      'A demand-forecasting model whose output drives automatic purchase reminders, so reorders follow predicted demand instead of guesswork.',
    stack: ['Python', 'Machine Learning', 'JavaScript', 'MySQL'],
  },
];

// Newest first.
export const experience = [
  {
    role: 'Flutter Developer',
    company: 'WebOcto',
    period: 'Jun 2026 — Present',
    current: true,
    points: [
      'Build cross-platform Flutter apps for Android and iOS.',
      'Integrate REST APIs and Supabase backends with clean state management.',
      'Implemented Firebase Analytics and Crashlytics to track user journeys and improve stability.',
      'Delivered English / Greek localization, deep linking and form validation.',
      'Handle Play Store and App Store deployment, including signed builds and release configuration.',
      'Work with developers, designers and QA in an Agile team to ship features on schedule.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Purity Technology Solutions',
    period: 'May 2024 — Jun 2026',
    points: [
      'Developed Flutter apps with product listing, category filters, cart and order placement flows.',
      'Kept cart updates and order status in sync across screens with Provider.',
      'Integrated Razorpay payments with success, failure and retry handling for reliable transactions.',
      'Implemented authentication with session persistence, order history and REST APIs with error handling.',
      'Optimized large product lists with ListView.builder and reusable widgets.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Purity Technology Solutions',
    period: 'Jan 2024 — Apr 2024',
    points: [
      'Built CRM features for lead, contact and sales record management.',
      'Integrated the Twilio WhatsApp API for automated customer notifications and follow-ups.',
      'Developed a reminder system for scheduled follow-ups and pending activities.',
      'Worked on the cross-platform version of the CRM for a consistent experience across devices.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Mobile',
    note: 'What I use every day',
    items: ['Flutter', 'Dart', 'Provider', 'Responsive UI', 'Reusable widgets', 'Localization', 'Deep linking', 'Android App Links'],
  },
  {
    title: 'Services',
    note: 'Backends and integrations',
    items: ['REST APIs', 'JSON', 'Firebase Auth', 'Firebase Analytics', 'Crashlytics', 'Supabase', 'Razorpay', 'Split payments', 'Maps'],
  },
  {
    title: 'Architecture',
    note: 'How I keep apps maintainable',
    items: ['State management', 'Clean Architecture', 'Dependency injection', 'Form validation', 'Error handling'],
  },
  {
    title: 'Release',
    note: 'Getting apps into people’s hands',
    items: ['Google Play Console', 'App Store Connect', 'Signed builds (APK / AAB / IPA)', 'Release management'],
  },
  {
    title: 'Web',
    note: 'Where I started',
    items: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'SAP Spartacus', 'HTML & CSS'],
  },
  {
    title: 'Tools',
    note: 'Day-to-day workflow',
    items: ['Git', 'Postman', 'Jira', 'Android Studio', 'Xcode', 'VS Code', 'Agile'],
  },
];
