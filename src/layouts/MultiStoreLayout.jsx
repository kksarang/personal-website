import React from 'react';
import { Store } from 'lucide-react';
import { M } from '../data/multistore';
import ProductSiteLayout from './ProductSiteLayout';

const site = {
    base: M,
    name: 'MultiStore',
    icon: Store,
    color: '#ff6108',
    apps: [['POS', 'pos', 'Bill on a tablet, web or Windows'], ['Billing and reports', 'billing', 'Invoices, dues, expenses'], ['Team app', 'team-app', 'Branches send orders'], ['Manager app', 'manager-app', 'The owner sees everything'], ['Customer app', 'demo?app=customer', 'Try a working sample'], ['Delivery partner app', 'demo?app=partner', 'Try a working sample']],
    nav: [['Why SaaS', 'saas'], ['Activities', 'activities'], ['Businesses', 'businesses'], ['Growth', 'growth'], ['Pricing', 'pricing'], ['Getting started', 'start']],
    late: 'growth',
    more: [['Features', 'features'], ['Questions', 'questions'], ['Order MultiStore', 'order']],
    cta: ['Live demo', 'demo'],
    by: 'Business management platform by',
    ask: 'Start with one branch. Add the rest when you are ready.',
    next: [['demo', 'Use the live demo', 'Four apps, one order. No sign-up.'], ['order', 'Order MultiStore', 'Choose a plan and send it to us.']],
    quiet: 'order',
    foot: [
        ['Product', [['Why SaaS', 'saas'], ['POS billing', 'pos'], ['Billing and reports', 'billing'], ['Activities', 'activities'], ['Team app', 'team-app'], ['Manager app', 'manager-app'], ['Growth', 'growth'], ['All features', 'features'], ['Live demo', 'demo']]],
        ['Buying', [['Pricing', 'pricing'], ['Getting started', 'start'], ['Questions', 'questions'], ['Order MultiStore', 'order']]],
    ],
};

export default function MultiStoreLayout() {
    return <ProductSiteLayout site={site} />;
}
