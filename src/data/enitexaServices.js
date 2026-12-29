/** Full service catalogue for /enitexa.ai/services, grouped the way clients ask for work. */
const S = '/enitexa.ai/services';

export const serviceCatalog = [
    {
        id: 'product-saas',
        visual: 'saas-product-development',
        title: 'Product and SaaS',
        short: 'SaaS',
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
        visual: 'mobile-app-development',
        title: 'Mobile app development',
        short: 'Mobile apps',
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
        visual: 'website-development',
        title: 'Website and web app development',
        short: 'Websites',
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
        visual: 'backend-development',
        title: 'Backend, database and cloud',
        short: 'Backend and cloud',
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
        visual: 'erp-development',
        title: 'Business software',
        short: 'Business software',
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
        visual: 'ui-ux-design',
        title: 'UI, UX and brand design',
        short: 'Design',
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
        visual: 'seo-services',
        title: 'Digital marketing and SEO',
        short: 'Marketing and SEO',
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
        visual: 'support',
        title: 'Support and maintenance',
        short: 'Support',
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

/** "Not sure what to ask for?" on the services page. steps: [service, why, link]; type and brief prefill the contact form. */
export const serviceGoals = [
    {
        label: 'I have an app idea',
        type: 'Mobile app',
        brief: 'I have an app idea and need help planning the first version.',
        steps: [
            ['UX design and prototype', 'Click through the idea before paying to build it.', `${S}/ui-ux-design`],
            ['Mobile app development', 'One Flutter or React Native app for both stores, or native if it needs it.', `${S}/mobile-app-development`],
            ['Backend and database', 'Accounts, data and notifications behind the app.', `${S}/backend-development`],
        ],
    },
    {
        label: 'My business runs on Excel and WhatsApp',
        type: 'ERP or operations system',
        brief: 'We run our business on Excel and WhatsApp and want one system instead.',
        steps: [
            ['ERP or business software', 'Orders, stock, staff and billing in one place.', `${S}/erp-development`],
            ['Data move', 'Bring in your existing sheets, cleaned up.', `${S}/backend-development`],
            ['Staff or customer app', 'Add it once the main system is running well.', `${S}/mobile-app-development`],
        ],
    },
    {
        label: 'I need more customers',
        type: 'Marketing',
        brief: 'We want more enquiries from Google and social media.',
        steps: [
            ['SEO and local SEO', 'Be found when people nearby search for what you sell.', `${S}/seo-services`],
            ['Google and Meta ads', 'Enquiries sooner, with a clear cost for each.', `${S}/digital-marketing`],
            ['Social media', 'Regular posts that show your work and build trust.', `${S}/social-media-marketing`],
        ],
    },
    {
        label: 'My website looks old or loads slowly',
        type: 'Web platform',
        brief: 'Our website looks old or loads slowly and we want to improve it.',
        steps: [
            ['Website development', 'A faster site you can update yourself.', `${S}/website-development`],
            ['Logo and brand', 'Refresh the look at the same time, if it needs it.', `${S}/logo-design-branding`],
            ['SEO', 'Keep the rankings you have during the move, then grow them.', `${S}/seo-services`],
        ],
    },
    {
        label: 'I want to sell software by subscription',
        type: 'SaaS product',
        brief: 'I want to build a SaaS product and sell it by subscription.',
        steps: [
            ['SaaS development', 'Planning, architecture, billing and admin, explained in plain words.', `${S}/saas-product-development`],
            ['UI and UX design', 'Sign-up and first steps decide who stays.', `${S}/ui-ux-design`],
            ['SEO', 'Bring in trial users without paying for each click.', `${S}/seo-services`],
        ],
    },
];
