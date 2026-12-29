import { projects } from './projects';

/** Work shown only on the Enitexa.Ai site. Same shape as entries in projects.js. */
const extraProjects = [
    {
        id: 'ex-newscotland',
        title: 'New Scotland Tours',
        slug: 'new-scotland-tours',
        description: 'Tour and taxi booking website for a private operator in Sydney, Nova Scotia, covering the Cabot Trail and cruise excursions.',
        github: 'https://kksarang.github.io/New-Scotland-Coastal-and-Cape-Breton-Tours/',
        appDetails: { category: 'Travel website', platform: 'Web Application', availability: 'Live', techStack: 'Responsive web' },
        overview: 'New Scotland Coastal & Cape Breton Tours runs private sightseeing, cruise terminal pickups and taxi transfers from Sydney, Nova Scotia. The website brings tours, destinations and transfers together and gives visitors several ways to enquire.',
        features: ['Search by destination and date', 'Tour, destination and cruise excursion pages', 'Taxi and transfer enquiries', 'Saved tours', 'Call, WhatsApp and text shortcuts on phones', 'Travel guides written for search'],
        techStack: ['JavaScript', 'Responsive design', 'Local SEO', 'GitHub Pages'],
    },
    {
        id: 'ex-nexus',
        title: 'Nexus Playzone',
        slug: 'nexus-playzone',
        description: 'Website and session booking for a PS5 gaming cafe in Panoor, Kannur, with six stations and a private room.',
        github: 'https://nexus-pi-two-41.vercel.app',
        appDetails: { category: 'Booking website', platform: 'Web Application', availability: 'Live', techStack: 'TypeScript' },
        overview: 'Nexus Playzone is a gaming cafe serving Panoor, Thalassery, Koothuparamba and Kannur. The site shows the stations, games and prices, and takes players straight to booking.',
        features: ['Station-by-station selection', 'Session booking', 'Games, pricing and gallery', 'Private room and car simulator pages', 'WhatsApp contact', 'Dark, game-inspired visual design'],
        techStack: ['TypeScript', 'React', 'Vercel', 'Local SEO'],
    },
    {
        id: 'ex-infoparkapp',
        title: 'InfoparkDaily mobile app',
        slug: 'infopark-daily-app',
        description: 'Kerala IT park jobs, a resume builder and learning tracks in one Flutter app.',
        github: '#',
        appDetails: { category: 'Mobile app', platform: 'Mobile (iOS + Android)', availability: 'Private build', techStack: 'Flutter' },
        overview: 'The mobile companion to InfoparkDaily. Job seekers can browse openings as a guest, build a resume from a template, export it as a PDF and keep learning between interviews.',
        features: ['Live job openings from the website', 'Guest browsing without an account', 'ATS-friendly and photo resume templates', 'PDF export', 'Learning tracks and coding practice', 'Resumes saved offline'],
        techStack: ['Flutter', 'Dart', 'Firebase', 'Riverpod'],
    },
    {
        id: 'ex-resumex',
        title: 'ResumeX',
        slug: 'resumex',
        description: 'Mobile resume builder with more than 100 templates, live preview and ATS-safe PDF export.',
        github: '#',
        appDetails: { category: 'Mobile app', platform: 'Mobile (iOS + Android)', availability: 'Private build', techStack: 'Flutter' },
        overview: 'ResumeX makes it possible to write a professional resume on a phone. People pick a template, fill in their story step by step, see the result as they type and export a clean PDF.',
        features: ['100+ modern, minimal, creative and classic templates', 'Live preview while editing', 'ATS-safe PDF export', 'Switch templates without retyping', 'Email and Google sign-in', 'Multiple saved resumes'],
        techStack: ['Flutter', 'Dart', 'Firebase', 'Riverpod'],
    },
    {
        id: 'ex-duotrack',
        title: 'DuoTrack',
        slug: 'duotrack',
        description: 'An expense tracker and a habit tracker in a single app, with a shared analytics view.',
        github: '#',
        appDetails: { category: 'Mobile app', platform: 'Mobile (iOS + Android)', availability: 'Private build', techStack: 'Flutter' },
        overview: 'DuoTrack puts money and habits side by side. Entries save on the device when there is no connection, and the analytics view brings both together.',
        features: ['Income and expense tracking by month', 'Daily habits with progress and calendar', 'Combined analytics', 'PDF reports', 'Offline mode', 'Reminders'],
        techStack: ['Flutter', 'Dart', 'Firebase', 'Riverpod'],
    },
    {
        id: 'ex-kkcars',
        title: 'KKCARS',
        slug: 'kkcars',
        description: 'Used-car website with an admin CMS for listings, sales status and buyer leads.',
        github: '#',
        appDetails: { category: 'Web platform and CMS', platform: 'Web Application', availability: 'Private build', techStack: 'React + Firebase' },
        overview: 'KKCARS pairs a public used-car showroom for Malappuram with a private dashboard. Staff add cars, mark them sold and follow each lead from new to closed.',
        features: ['Search by brand, fuel, location and price', 'Sell-your-car requests', 'Car listing management', 'Lead tracking from new to closed', 'Dashboard with sold cars and conversion rate', 'Protected admin sign-in'],
        techStack: ['React', 'Firebase', 'Firestore', 'Tailwind CSS'],
    },
    {
        id: 'ex-perfume',
        title: 'HN Perfumes',
        slug: 'hn-perfumes',
        description: 'Online perfume store with collections, product filters, cart and checkout.',
        github: '#',
        appDetails: { category: 'E-commerce website', platform: 'Web Application', availability: 'Private build', techStack: 'Next.js' },
        overview: 'A full-screen, scent-led storefront. Shoppers move from the featured fragrance into collections, filter by note and gender, and check out from the cart.',
        features: ['Featured fragrance storytelling', 'Collections and shop pages', 'Filters by category and gender', 'Cart and checkout', 'Customer accounts', 'Mobile-first layout'],
        techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    },
    {
        id: 'ex-travacations',
        title: 'Travacations',
        slug: 'travacations',
        description: 'Group-trip website for a travel company, with itineraries for Nagaland, Kashmir and more.',
        github: 'https://kksarang.github.io/Travacations/',
        appDetails: { category: 'Travel website', platform: 'Web Application', availability: 'Live', techStack: 'HTML, CSS, JavaScript' },
        overview: 'Travacations promotes small group trips such as the Hornbill Festival in Nagaland. Each trip has its route, dates and group size, and enquiries go directly to WhatsApp.',
        features: ['Trip and event listings', 'Route and date details', 'Photo-led pages', 'WhatsApp enquiries', 'Responsive layout'],
        techStack: ['HTML', 'CSS', 'JavaScript'],
    },
    {
        id: 'ex-delivery',
        title: 'Food delivery app interface',
        slug: 'food-delivery-app',
        description: 'Flutter interface for a burger delivery brand: welcome, phone sign-in, OTP and location access.',
        github: '#',
        appDetails: { category: 'Mobile app UI concept', platform: 'Mobile (iOS + Android)', availability: 'Interface concept', techStack: 'Flutter' },
        overview: 'An interface concept for the first minute of a food delivery app. It covers the welcome screen, sign-in by phone number, OTP and location permission.',
        features: ['Welcome screen', 'Phone number and OTP sign-in', 'Location permission flow', 'Layouts that adapt to screen size'],
        techStack: ['Flutter', 'Dart'],
    },
];

const LEAD = ['infopark-daily', 'new-scotland-tours', 'nexus-playzone', 'holybro-qatar', 'kk-traveler', 'infopark-daily-app', 'resumex', 'kkcars', 'hn-perfumes', 'duotrack', 'expenser-app', 'travacations'];
const rank = (slug) => {
    const i = LEAD.indexOf(slug);
    return i === -1 ? LEAD.length : i;
};

export const portfolio = [...projects.filter((p) => !p.hidden), ...extraProjects].sort((a, b) => rank(a.slug) - rank(b.slug));
