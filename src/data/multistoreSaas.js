import { inr, plans } from './multistorePricing';

/** Yearly price spread over 365 days, rounded up so we never show less than it costs. */
export const perDay = (plan) => Math.ceil(plan.year / 365);
export const FROM_DAY = inr(perDay(plans[0]));

/** [topic, software on one computer, MultiStore] */
export const saasCompare = [
    ['To begin', 'A licence, an installation and often a server', `A subscription from ${inr(plans[0].month)} a month`],
    ['Where it opens', 'On the computer where it is installed', 'On your phone, tablet and web browser'],
    ['A new branch', 'Install and set up everything again', 'Add the branch and give it a login'],
    ['New versions', 'Someone visits, or you stay on the old one', 'We update it. Included in the subscription'],
    ['Numbers from every branch', 'Collected by phone at night', 'On one screen through the day'],
    ['A computer breaks', 'Your data may be lost with it', 'Sign in on another one and continue'],
    ['If you stop', 'The money is already spent', 'Stop after the paid month. We send your data'],
];

export const saasIncluded = [
    ['Hosting', 'No server to buy or look after'],
    ['Updates', 'You always have the current version'],
    ['Support', 'Help on WhatsApp and phone'],
    ['Your own database', 'Separate from every other business'],
    ['Both ready apps', 'Team app and Manager app, with your name and logo'],
    ['Training', 'For the main store and every branch'],
];

export const saasClean = [
    ['shop-home', 'Your team sees their work', 'Products, orders and nothing about sales or costs.'],
    ['admin-dashboard', 'You see the day', 'What needs an answer is at the top.'],
    ['admin-prepare', 'The kitchen or store sees a list', 'Every branch already added up.'],
];

export const saasFaqs = [
    ['What does SaaS mean?', 'Software as a service. You do not buy and install a program. You subscribe, sign in and use it, and we host it, update it and support it.'],
    ['Why is the price so low?', 'Every business uses the same tested platform, so nobody pays to build it from the beginning. You pay for your setup and your number of branches.'],
    ['Is my data mixed with other businesses?', 'No. Every business has its own separate database. If you leave, ask before the subscription ends and we send you a copy.'],
    ['Is everything ready today?', 'The Team app and Manager app are ready, and that is what the plans include. One POS counter is also in every plan and is built to order for you. Customer and delivery partner apps are built to order with a price agreed first.'],
    ['Can I pay once and own it?', 'Yes. The one-time licence runs on a cloud account in your name. Hosting is then billed to you by the cloud provider.'],
];
