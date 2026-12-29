import React from 'react';
import { WashingMachine } from 'lucide-react';
import { C } from '../data/cleanso';
import ProductSiteLayout from './ProductSiteLayout';

const site = {
    base: C,
    name: 'Cleanso',
    icon: WashingMachine,
    color: '#0f6f67',
    scope: 'cl-theme',
    apps: [['Counter and tags', 'counter', 'Bill by garment and print tags'], ['Customer app', 'apps#customer', 'Book, track and pay'], ['Rider app', 'apps#rider', 'Pickups and deliveries'], ['Store console', 'apps#store', 'Orders, stock, staff, reports']],
    nav: [['Features', 'features'], ['Laundries', 'laundries'], ['Pricing', 'pricing'], ['Getting started', 'start']],
    more: [['Questions', 'start#questions']],
    cta: ['Make a bill', 'counter'],
    by: 'Laundry software by',
    ask: 'Start at the counter. Add the apps when you begin pickup.',
    next: [['counter', 'Make a laundry bill', 'Pick garments and see the tags.'], ['pricing', 'Work out your price', 'Choose the parts you need.']],
    foot: [
        ['Product', [['Counter and tags', 'counter'], ['Customer app', 'apps#customer'], ['Rider app', 'apps#rider'], ['Store console', 'apps#store'], ['All features', 'features']]],
        ['Buying', [['For your laundry', 'laundries'], ['Pricing', 'pricing'], ['Getting started', 'start'], ['Questions', 'start#questions']]],
    ],
};

export default function CleansoLayout() {
    return <ProductSiteLayout site={site} />;
}
