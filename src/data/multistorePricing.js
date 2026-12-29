/** Prices for Enitexa MultiStore, in rupees before tax. Change them here; every page follows. */
export const plans = [
    { id: 'starter', name: 'Starter', shops: 3, text: 'For a business with its first branches.', month: 999, year: 9990, once: 29999, care: 5999 },
    { id: 'growth', name: 'Growth', shops: 10, text: 'For a business opening new branches.', month: 1999, year: 19990, once: 49999, care: 9999 },
    { id: 'chain', name: 'Chain', shops: 25, text: 'For a chain with managers in every area.', month: 3499, year: 34990, once: 79999, care: 15999 },
];
export const SETUP_MONTHLY = 1999;
export const cms = { setup: 4999, month: 299, year: 2990, once: 9999 };

/** Payment links by `${plan}-${billing}`, for example { 'starter-year': 'https://rzp.io/...' }.
 *  While a link is missing, the order form asks for an invoice instead. */
export const payLinks = {};

export const billings = [
    { id: 'month', label: 'Monthly', unit: 'a month', note: 'Start small. Stop at the end of any month.' },
    { id: 'year', label: 'Yearly', unit: 'a year', note: 'Pay for 10 months, use 12. Setup is included.' },
    { id: 'once', label: 'One-time', unit: 'once', note: 'A licence on your own cloud account. Setup is included.' },
];

export const waysToPay = [
    ['Best for', 'Trying it with little money first', 'Shops that will use it all year', 'Owners who plan to keep it for five years or more'],
    ['Setup and first product list', 'Paid once', 'Included', 'Included'],
    ['Hosting', 'Included', 'Included', 'Your own cloud account, billed to you'],
    ['Updates and support', 'Included', 'Included', 'First year included, then optional'],
    ['When you stop', 'Ends after the paid month', 'Ends after the paid year', 'You keep using your version'],
    ['Your data', 'Yours. We send a copy', 'Yours. We send a copy', 'Already in your account'],
];

export const inEveryPlan = ['Team app and Manager app', 'Your name, logo and colours', 'Unlimited products and orders', 'Stock, transfers and deliveries', 'Staff logins, roles and approvals', 'Payments, dues and coupons', 'Sales, profit and reports', 'One POS counter, tablet, web or Windows', 'Order and invoice PDFs', 'Your own separate database', 'Training for your team', 'Help on WhatsApp and phone'];

export const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
export const planFor = (shops) => plans.find((p) => shops <= p.shops) || null;

/** Works out what is due first and what follows. Returns null above the largest plan. */
export function quote({ planId, billing, withCms }) {
    const plan = plans.find((p) => p.id === planId);
    if (!plan) return null;
    const unit = billings.find((b) => b.id === billing).unit;
    const lines = [[`${plan.name}, up to ${plan.shops} branches`, plan[billing]]];
    if (billing === 'month') lines.push(['Setup, paid once', SETUP_MONTHLY]);
    if (withCms) {
        lines.push(['Website and CMS', cms[billing]]);
        if (billing !== 'once') lines.push(['Website design and setup, paid once', cms.setup]);
    }
    const first = lines.reduce((n, [, amount]) => n + amount, 0);
    const next = billing === 'once' ? 0 : plan[billing] + (withCms ? cms[billing] : 0);
    return { plan, unit, lines, first, next };
}
