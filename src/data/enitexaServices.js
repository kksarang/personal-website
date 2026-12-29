/** Full service catalogue for /enitexa.ai/services, grouped the way clients ask for work. */
const S = '/enitexa.ai/services';

export const serviceCatalog = [
    {
        id: 'product-saas',
        title: 'Product and SaaS',
        text: 'Turn an idea or an internal process into software people subscribe to.',
        link: ['SaaS product development', `${S}/saas-product-development`],
        items: [
            ['SaaS development', 'Accounts, plans, billing and admin'],
            ['MVP development', 'A first version you can put in front of users'],
            ['Product planning', 'Scope, user flows and a costed roadmap'],
            ['White-label software', 'Your brand on a tested product'],
            ['Payment integration', 'Razorpay, Stripe, UPI and subscriptions'],
            ['AI features', 'Chat assistants, search and document reading'],
        ],
    },
    {
        id: 'mobile',
        title: 'Mobile app development',
        text: 'Native and cross-platform apps, from first screen to store approval.',
        link: ['Mobile app development', `${S}/mobile-app-development`],
        items: [
            ['iOS app development', 'Swift and SwiftUI for iPhone and iPad'],
            ['Android app development', 'Kotlin and Jetpack Compose'],
            ['Flutter app development', 'One codebase for iOS and Android'],
            ['React Native development', 'Mobile apps for JavaScript teams'],
            ['App Store and Play Store release', 'Listings, review and updates'],
            ['App upgrades and rescue', 'Fix, modernise or finish an existing app'],
        ],
    },
    {
        id: 'web',
        title: 'Website and web app development',
        text: 'Company websites, online shops and browser-based software.',
        link: ['Website development', `${S}/website-development`],
        items: [
            ['Business websites', 'Fast, editable and ready for search'],
            ['React JS development', 'Interactive web apps and dashboards'],
            ['Angular development', 'Structured apps for larger teams'],
            ['Next.js development', 'Quick pages that search engines can read'],
            ['E-commerce websites', 'Catalogue, cart, checkout and delivery'],
            ['CMS and admin panels', 'Update content, stock and leads yourself'],
        ],
    },
    {
        id: 'backend',
        title: 'Backend, database and cloud',
        text: 'The server side that keeps apps fast, secure and in sync.',
        link: ['Backend and database development', `${S}/backend-development`],
        items: [
            ['Django and Python', 'Business systems with a strong admin panel'],
            ['Node.js and Express', 'APIs and real-time features'],
            ['REST API development', 'One backend for web, iOS and Android'],
            ['MySQL and PostgreSQL', 'Database design, tuning and migration'],
            ['Firebase and MongoDB', 'Realtime sync and flexible data'],
            ['Cloud hosting and DevOps', 'AWS, Docker, backups and monitoring'],
        ],
    },
    {
        id: 'business',
        title: 'Business software',
        text: 'Replace registers, spreadsheets and disconnected tools.',
        link: ['ERP development', `${S}/erp-development`],
        items: [
            ['ERP software', 'Sales, stock, people and projects together'],
            ['CRM and lead tracking', 'Every enquiry followed up'],
            ['POS and billing software', 'Counter sales, invoices and receipts'],
            ['Inventory management', 'Stock levels, suppliers and reorder alerts'],
            ['Booking systems', 'Slots, availability and reminders'],
            ['Delivery management', 'Riders, routes and live order status'],
        ],
    },
    {
        id: 'design',
        title: 'UI, UX and brand design',
        text: 'Screens that are easy to use and a brand that is easy to remember.',
        link: ['UI and UX design', `${S}/ui-ux-design`],
        items: [
            ['UX design', 'Research, user flows and wireframes', `${S}/ui-ux-design`],
            ['UI design', 'App and website screens in Figma', `${S}/ui-ux-design`],
            ['UI development', 'Designs built in React or Angular', `${S}/ui-development`],
            ['Logo design', 'Marks that work at every size', `${S}/logo-design-branding`],
            ['Brand identity', 'Colour, type and usage guidelines', `${S}/logo-design-branding`],
            ['Prototypes', 'Click through it before you pay to build it', `${S}/ui-ux-design`],
        ],
    },
    {
        id: 'growth',
        title: 'Digital marketing and SEO',
        text: 'Get found, get enquiries and see which channel brought them.',
        link: ['Digital marketing', `${S}/digital-marketing`],
        items: [
            ['SEO', 'Technical fixes, keywords and content', `${S}/seo-services`],
            ['Local SEO', 'Google Business Profile and map results', `${S}/seo-services`],
            ['Google Ads', 'Search and display campaigns', `${S}/digital-marketing`],
            ['Social media marketing', 'Instagram, Facebook and LinkedIn', `${S}/social-media-marketing`],
            ['Content and creatives', 'Posts, reels, posters and copy', `${S}/social-media-marketing`],
            ['Analytics', 'Tracking that ties visits to enquiries', `${S}/digital-marketing`],
        ],
    },
    {
        id: 'support',
        title: 'Support and maintenance',
        text: 'Keep what you have running, or hand us something half-finished.',
        link: ['Ask about support', '/enitexa.ai/contact'],
        items: [
            ['App and website maintenance', 'Updates, fixes and monitoring'],
            ['Performance tuning', 'Faster pages, queries and app start'],
            ['Quality testing', 'Manual and automated checks'],
            ['Code review', 'An honest report on an existing codebase'],
            ['System migration', 'Move platforms without losing data'],
            ['Dedicated developers', 'Our engineers inside your team'],
        ],
    },
];

export const serviceCount = serviceCatalog.reduce((n, g) => n + g.items.length, 0);

export const mobilePlatforms = [
    { name: 'Native iOS', stack: 'Swift, SwiftUI', best: 'iPhone-first products and deep use of Apple features', code: 'iOS only' },
    { name: 'Native Android', stack: 'Kotlin, Jetpack Compose', best: 'Wide device support, background work and hardware access', code: 'Android only' },
    { name: 'Flutter', stack: 'Dart, Firebase', best: 'Custom design on both stores with one team', code: 'Shared across iOS and Android' },
    { name: 'React Native', stack: 'TypeScript, Expo', best: 'Companies that already build with React', code: 'Shared across iOS and Android' },
];

export const techStack = [
    ['Mobile', ['Flutter', 'React Native', 'Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'Dart']],
    ['Web', ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML and CSS']],
    ['Backend', ['Django', 'Python', 'Node.js', 'Express', 'REST APIs', 'Firebase Functions']],
    ['Database', ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Firestore', 'SQLite', 'Redis']],
    ['Cloud', ['AWS', 'Google Cloud', 'Firebase', 'Vercel', 'Docker', 'GitHub Actions']],
    ['Design', ['Figma', 'Photoshop', 'Illustrator', 'Design systems']],
    ['Growth', ['Search Console', 'Google Analytics', 'Google Ads', 'Meta Ads', 'Tag Manager']],
];
