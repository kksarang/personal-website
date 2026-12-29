/** Real product captures and copy used across the Enitexa.Ai marketing pages. */

export const workShots = {
    'infopark-daily': { desktop: '/assets/work/infopark.webp', mobile: '/assets/work/infopark-m.webp', color: '#f2b705' },
    'kk-traveler': { desktop: '/assets/work/kktravel.webp', mobile: '/assets/work/kktravel-m.webp', color: '#2f62e0' },
    'holybro-qatar': { desktop: '/assets/work/holybro.webp', mobile: '/assets/work/holybro-m.webp', color: '#8a1538' },
    cleanso: { desktop: '/assets/work/cleanso.webp', mobile: '/assets/work/cleanso-m.webp', color: '#11756e' },
    'expenser-app': { image: '/assets/expenser/login_mockup.png', color: '#6d3fe0' },
};

export const heroShowcase = [
    {
        id: 'infopark-daily',
        name: 'InfoparkDaily',
        kind: 'Community and jobs platform',
        url: 'infoparkdaily.online',
        to: '/enitexa.ai/work/infopark-daily',
        ...workShots['infopark-daily'],
    },
    {
        id: 'kk-traveler',
        name: 'KK Traveler',
        kind: 'Travel booking platform',
        url: 'kk-travel-company.vercel.app',
        to: '/enitexa.ai/work/kk-traveler',
        ...workShots['kk-traveler'],
    },
    {
        id: 'cleanso',
        name: 'Cleanso',
        kind: 'Laundry management software',
        url: 'kksarang.github.io/laundry',
        to: '/enitexa.ai/cleanso',
        ...workShots.cleanso,
    },
    {
        id: 'erp',
        name: 'Enitexa.Ai ERP',
        kind: 'Operations dashboard',
        url: 'enitexa.ai/erp/dashboard',
        to: '/enitexa.ai/erp/dashboard',
        desktop: '/assets/work/erp.webp',
        mobile: '/assets/work/erp-m.webp',
        color: '#d63a02',
    },
];

export const products = [
    {
        id: 'erp',
        name: 'Enitexa.Ai ERP',
        summary: 'Customers, projects, inventory, people and analytics in one console, set up around how your teams already work.',
        points: ['Customer, client and site records', 'Inventory and employee management', 'Revenue and project analytics'],
        image: '/assets/work/erp-analytics.webp',
        url: 'enitexa.ai/erp/analytics',
        primary: { label: 'Open the ERP demo', to: '/enitexa.ai/erp/dashboard' },
        secondary: { label: 'ERP features', to: '/enitexa.ai/solutions/erp' },
    },
    {
        id: 'cleanso',
        name: 'Cleanso',
        summary: 'White-label laundry software, now in development: a customer booking app, a delivery app, and a counter system with billing.',
        points: ['Pickup and delivery booking', 'Rider assignment and proof of delivery', 'Counter billing across branches'],
        image: '/assets/work/cleanso.webp',
        url: 'kksarang.github.io/laundry',
        primary: { label: 'See Cleanso', to: '/enitexa.ai/cleanso' },
    },
    {
        id: 'saas',
        name: 'Enitexa.Ai SaaS',
        summary: 'A SaaS foundation for operations, finance and compliance teams, with thirteen console layouts you can click through.',
        points: ['Operational dashboards', 'Reporting modules', 'Multi-tenant platform model'],
        image: '/assets/work/saas.webp',
        url: 'enitexa.ai/saas/demo',
        primary: { label: 'Try the console demos', to: '/enitexa.ai/saas/demo' },
        secondary: { label: 'Platform details', to: '/enitexa.ai/saas' },
    },
    {
        id: 'ai',
        name: 'Enitexa.Ai Assistant',
        summary: 'An early preview of a guided assistant for architecture options, workflow ideas and project planning.',
        points: ['Chat interface', 'Modes for different kinds of question', 'Project planning help'],
        image: '/assets/work/ai.webp',
        url: 'enitexa.ai/ai',
        primary: { label: 'Open the preview', to: '/enitexa.ai/ai' },
    },
];

export const founders = [
    {
        name: 'Sarang R',
        role: 'Chief Executive Officer',
        bio: 'Leads strategy, partnerships, and growth planning with a focus on long-term value creation.',
        image: '/assets/images/gallery/1.jpg',
        links: [
            { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sarang-rajan/' },
            { label: 'Website', url: 'https://sarangrajan.in/' },
        ],
    },
    {
        name: 'Irshad KP',
        role: 'Chief Technology Officer',
        bio: 'Drives architecture direction, engineering quality, and scalable system delivery across projects.',
        image: '/assets/images/gallery/irs.png',
        links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/irshad1212/' }],
    },
    {
        name: 'Russel VK',
        role: 'Chief Operating Officer',
        bio: 'Oversees delivery operations, client coordination, and day-to-day execution across engagements.',
        image: '/assets/images/gallery/russ.jpeg',
        links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/russel-vk-7327152a3/' }],
    },
];
