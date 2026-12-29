/** Extra detail for the products page. Names, statuses and links live in enitexaShowcase.js. */
const shot = (name) => `/assets/work/products/${name}.webp`;
const work = (name) => `/assets/work/${name}.webp`;

/** What each status means to a buyer. */
export const statusNotes = {
    Available: 'We set it up for your business.',
    Live: 'People use it today.',
    Demo: 'Try it now with sample data.',
    'In development': 'Screens and prices are ready to see.',
};

/** screens: { label, url, image } for a browser, or { label, phones } for app screens. */
export const productDetails = {
    multistore: {
        short: 'MultiStore',
        color: '#17212b',
        madeFor: 'Any business that supplies its own shops',
        runsOn: 'Android phones and tablets',
        screens: [
            ['Order and receive', 'shop-sale', 'admin-orders'],
            ['Track and prepare', 'shop-order-preparing', 'admin-prepare'],
            ['Shop home and dashboard', 'shop-home', 'admin-dashboard'],
            ['Stock and profit', 'admin-inventory', 'admin-analytics'],
        ].map(([label, ...names]) => ({ label, phones: names.map((n) => [`/assets/multistore/${n}.webp`, `${n.startsWith('shop') ? 'Shop' : 'Admin'} app screen: ${label.toLowerCase()}`]) })),
    },
    cleanso: {
        short: 'Cleanso',
        color: '#11756e',
        madeFor: 'Laundry stores, chains and franchises',
        runsOn: 'Customer app, rider app, web console',
        screens: [
            { label: 'Store dashboard', url: 'Cleanso store console', image: shot('cleanso-dashboard') },
            { label: 'Order board', url: 'Cleanso store console', image: shot('cleanso-orders') },
            { label: 'Counter billing', url: 'Cleanso store console', image: shot('cleanso-counter') },
            { label: 'Phone apps', phones: [[shot('cleanso-customer'), 'Customer app with order updates'], [shot('cleanso-rider'), 'Rider app with the route to a pickup']] },
        ],
    },
    bakery: {
        short: 'Bakery',
        color: '#d9a066',
        madeFor: 'Bakeries and cake shops',
        runsOn: 'Any browser: counter PC, tablet or phone',
        screens: [
            { label: 'Counter', url: 'enitexa.ai/products/bakery', image: shot('bakery-counter') },
            { label: 'Baking plan', url: 'enitexa.ai/products/bakery', image: shot('bakery-baking') },
            { label: 'Cake orders', url: 'enitexa.ai/products/bakery', image: shot('bakery-cake') },
            { label: 'Stock', url: 'enitexa.ai/products/bakery', image: shot('bakery-stock') },
            { label: 'Today', url: 'enitexa.ai/products/bakery', image: shot('bakery-today') },
        ],
    },
    infopark: {
        short: 'InfoparkDaily',
        color: '#f2b705',
        madeFor: 'Job seekers and staff in Kerala’s IT parks',
        runsOn: 'Website and mobile app',
        screens: [
            { label: 'Home', url: 'infoparkdaily.online', image: work('infopark') },
            { label: 'Job search', url: 'infoparkdaily.online', image: work('gallery/infopark-1') },
            { label: 'Resume builder', url: 'infoparkdaily.online', image: work('gallery/infopark-2') },
            { label: 'Tutorials', url: 'infoparkdaily.online', image: work('gallery/infopark-4') },
            { label: 'Mobile app', phones: [[work('infopark-app-2'), 'Welcome screen of the mobile app'], [work('infopark-app'), 'Resume templates in the mobile app']] },
        ],
    },
    erp: {
        short: 'ERP',
        color: '#c3d0db',
        madeFor: 'Companies with projects, stock and several teams',
        runsOn: 'Web console',
        screens: [
            { label: 'Analytics', url: 'enitexa.ai/erp/analytics', image: work('erp-analytics') },
            { label: 'Dashboard', url: 'enitexa.ai/erp/dashboard', image: work('erp') },
            { label: 'Projects', url: 'enitexa.ai/erp/projects', image: shot('erp-projects') },
            { label: 'Inventory', url: 'enitexa.ai/erp/inventory', image: shot('erp-inventory') },
        ],
    },
    saas: {
        short: 'SaaS',
        color: '#7f97b5',
        madeFor: 'Founders starting a subscription product',
        runsOn: 'Web console',
        screens: [
            { label: 'Operations', url: 'enitexa.ai/saas/demo', image: shot('saas-ops') },
            { label: 'Finance', url: 'enitexa.ai/saas/demo', image: shot('saas-finance') },
            { label: 'Security', url: 'enitexa.ai/saas/demo', image: shot('saas-security') },
            { label: 'Incidents', url: 'enitexa.ai/saas/demo', image: shot('saas-incident') },
        ],
    },
    ai: {
        short: 'Assistant',
        color: '#e6c9b4',
        madeFor: 'Teams planning a new system',
        runsOn: 'Web preview',
        screens: [{ label: 'Chat', url: 'enitexa.ai/ai', image: work('ai') }],
    },
};

export const setupSteps = [
    ['Try the demo', 'Open it with your team and note what does not match your day.'],
    ['Tell us the changes', 'Branches, prices, bills, languages, staff roles, reports.'],
    ['Approve the plan', 'You get a feature list, a price and dates before we start.'],
    ['Go live', 'We add your brand and data, train your staff and stay for the first days.'],
];

export const productFaqs = [
    { q: 'Can I start using one of these today?', a: 'Yes. Enitexa MultiStore, our Shop app and Admin app, can be set up for your business now, and InfoparkDaily is live. The bakery system, ERP, SaaS console and assistant are demos with sample data, and Cleanso is in development. Each one shows how the system works; we then set up a version for your business.' },
    { q: 'Can you change a product to suit my business?', a: 'Yes. Your logo, prices, branches, staff roles, bill format, languages and reports can all change. We list every change in the plan before work starts.' },
    { q: 'How much does it cost?', a: 'MultiStore and Cleanso have prices on their own pages. For the others, the price depends on the features and the number of apps you need. Tell us what you want and we will send a costed plan.' },
    { q: 'What is the difference between a product and a build to order?', a: 'A product already has working screens you can open. A build to order starts from a scope we know well, but the software is made for you.' },
    { q: 'Can it work with the tools I already use?', a: 'Often, yes. Payment gateways, WhatsApp, maps, accounting tools and barcode printers are common requests. Tell us which ones you use and we will check before we quote.' },
];
