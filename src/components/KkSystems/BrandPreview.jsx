import React, { useState } from 'react';
import { ArrowRight, BedDouble, BookOpen, Building2, Cake, Car, CarFront, Coffee, Compass, Croissant, Dumbbell, GraduationCap, HeartPulse, Home, KeyRound, Laptop, Menu, Mountain, Palmtree, Pizza, Scissors, Shirt, ShoppingBag, Sparkles, Stethoscope, Timer, Trophy, Utensils, Wrench } from 'lucide-react';
import { Btn } from './kit';

/* Original sample home pages. Everything inside is sized in em so one layout scales from phone to desktop. */
const TRADES = [
    { id: 'restaurant', label: 'Restaurant', name: 'Malabar Table', layout: 'banner', tone: 'ember', head: 'Good food, cooked slow.', sub: 'Biryani, grills and fresh seafood, served from noon.', cta: 'Book a table', nav: ['Menu', 'Order', 'Visit'], items: [['Dum biryani', '₹280', Utensils], ['Wood-fired pizza', '₹340', Pizza], ['Filter coffee', '₹60', Coffee]] },
    { id: 'clinic', label: 'Clinic', name: 'Care Point', layout: 'split', tone: 'ocean', head: 'See a doctor today.', sub: 'Pick a doctor, choose a time and skip the queue.', cta: 'Book a visit', nav: ['Doctors', 'Services', 'Contact'], items: [['General physician', 'Today', Stethoscope], ['Heart check', 'By slot', HeartPulse], ['Lab tests', 'At home', Timer]] },
    { id: 'travel', label: 'Travel', name: 'Far Hills', layout: 'poster', tone: 'forest', head: 'Leave on Friday.', sub: 'Small group trips across Kerala and beyond.', cta: 'See the trips', nav: ['Trips', 'Dates', 'Stories'], items: [['Munnar', '3 days', Mountain], ['Kovalam', '2 days', Palmtree], ['Wayanad', '4 days', Compass]] },
    { id: 'gym', label: 'Gym', name: 'Iron House', layout: 'banner', tone: 'night', head: 'Show up. Get strong.', sub: 'Coaching, classes and open gym from 5 am.', cta: 'Start a free trial', nav: ['Classes', 'Coaches', 'Plans'], items: [['Strength', '6 am', Dumbbell], ['Interval class', '7 am', Timer], ['Boxing', '6 pm', Trophy]] },
    { id: 'fashion', label: 'Fashion store', name: 'Neythu', layout: 'poster', tone: 'berry', head: 'Made to be worn.', sub: 'Handloom and everyday cotton, delivered to you.', cta: 'Shop the season', nav: ['New', 'Women', 'Men'], items: [['Linen shirt', '₹1,450', Shirt], ['Cotton kurta', '₹1,890', Sparkles], ['Tote bag', '₹690', ShoppingBag]] },
    { id: 'property', label: 'Real estate', name: 'Keystone Homes', layout: 'split', tone: 'forest', head: 'Find the home that fits.', sub: 'Checked listings, clear prices and guided visits.', cta: 'Search homes', nav: ['Buy', 'Rent', 'Sell'], items: [['3 BHK flat', 'Kakkanad', Building2], ['Family villa', 'Aluva', Home], ['Ready to move', 'Vyttila', KeyRound]] },
    { id: 'school', label: 'School', name: 'Bright Path', layout: 'split', tone: 'sun', head: 'Learning that lasts.', sub: 'Admissions, classes and parent updates in one place.', cta: 'Apply for admission', nav: ['Courses', 'Campus', 'Apply'], items: [['Primary', 'Age 5 to 10', BookOpen], ['Computer lab', 'All grades', Laptop], ['Senior', 'Grade 11, 12', GraduationCap]] },
    { id: 'garage', label: 'Car service', name: 'Torque Garage', layout: 'banner', tone: 'ocean', head: 'Your car, back by evening.', sub: 'Book a slot, follow the job and pay online.', cta: 'Book a service', nav: ['Services', 'Prices', 'Track'], items: [['Full service', '₹3,200', Wrench], ['Wheel alignment', '₹800', CarFront], ['Pickup', 'Free', Car]] },
    { id: 'bakery', label: 'Bakery', name: 'Morning Tray', layout: 'poster', tone: 'sun', head: 'Baked before sunrise.', sub: 'Breads, puffs and cakes made to order.', cta: 'Order a cake', nav: ['Cakes', 'Breads', 'Order'], items: [['Birthday cake', '₹950', Cake], ['Croissant', '₹90', Croissant], ['Coffee', '₹60', Coffee]] },
    { id: 'salon', label: 'Salon', name: 'Studio Nine', layout: 'split', tone: 'berry', head: 'An hour just for you.', sub: 'Hair, skin and bridal, with your favourite stylist.', cta: 'Pick a time', nav: ['Services', 'Stylists', 'Book'], items: [['Haircut', '₹450', Scissors], ['Bridal', 'By visit', Sparkles], ['Spa stay', 'Half day', BedDouble]] },
];

const TONES = {
    ocean: { label: 'Ocean', bg: '#f1f7fb', ink: '#0b2536', main: '#0b5c8a', on: '#ffffff', soft: '#cfe5f1' },
    forest: { label: 'Forest', bg: '#f2f6ef', ink: '#14281a', main: '#1f6138', on: '#ffffff', soft: '#d3e5d2' },
    berry: { label: 'Berry', bg: '#fbf2f5', ink: '#35101f', main: '#9c1f4f', on: '#ffffff', soft: '#f2d0dc' },
    ember: { label: 'Ember', bg: '#fdf3ee', ink: '#34130a', main: '#b63a14', on: '#ffffff', soft: '#f7d5c6' },
    sun: { label: 'Sun', bg: '#fffaf0', ink: '#2d2205', main: '#f5b81c', on: '#2d2205', soft: '#fde9b5' },
    night: { label: 'Night', bg: '#15171c', ink: '#f2f3f5', main: '#c9f04a', on: '#15171c', soft: '#2a2e37' },
};

const Art = ({ icon, tone, style }) => {
    const Icon = icon;
    return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '1.1em', background: tone.main, color: tone.on, display: 'grid', placeItems: 'center', ...style }}>
        <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <circle cx="150" cy="60" r="95" fill={tone.soft} opacity="0.2" />
            <circle cx="40" cy="190" r="80" fill={tone.ink} opacity="0.14" />
        </svg>
        <Icon style={{ position: 'relative', width: '38%', height: 'auto', maxHeight: '62%' }} strokeWidth={1.1} />
    </div>
    );
};

const Site = ({ trade, tone, name, phone }) => {
    const banner = trade.layout === 'banner';
    const poster = trade.layout === 'poster';
    const heroInk = banner ? tone.on : tone.ink;
    const Icon = trade.items[0][2];
    const heading = { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, lineHeight: 1, letterSpacing: '-0.03em', textWrap: 'balance' };
    const button = { display: 'inline-block', padding: '.8em 1.3em', borderRadius: '.6em', fontWeight: 600, background: banner ? tone.on : tone.main, color: banner ? tone.main : tone.on };

    return (
        <div style={{ containerType: 'inline-size', background: tone.bg }}>
            <div style={{ fontSize: phone ? '4.7cqw' : '1.6cqw', lineHeight: 1.45, color: tone.ink, height: phone ? '43em' : '39em', display: 'flex', flexDirection: 'column' }}>
                <div style={{ background: banner ? tone.main : 'transparent', color: heroInk, flex: phone ? 'none' : 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: phone ? '1.6em 1.4em' : '1.7em 3em' }}>
                        <b style={{ ...heading, fontSize: '1.4em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</b>
                        {phone ? <Menu style={{ width: '1.5em', height: '1.5em', flexShrink: 0 }} /> : <span style={{ display: 'flex', gap: '2em', fontWeight: 500 }}>{trade.nav.map((n) => <span key={n}>{n}</span>)}</span>}
                    </div>
                    <div style={{ flex: 1, minHeight: 0, display: phone || banner ? 'block' : 'grid', gridTemplateColumns: poster ? '1.25fr 1fr' : '1fr 1.1fr', gap: '3em', alignItems: 'center', padding: phone ? '1em 1.4em 1.6em' : '0 3em 2em', textAlign: banner && !phone ? 'center' : 'left' }}>
                        <div style={{ paddingTop: banner && !phone ? '1.6em' : 0 }}>
                            <p style={{ ...heading, fontSize: phone ? '2.9em' : poster ? '6em' : banner ? '5.6em' : '4.6em', margin: 0 }}>{trade.head}</p>
                            <p style={{ fontSize: '1.15em', margin: '1em 0 1.4em', maxWidth: banner && !phone ? 'none' : '26em' }}>{trade.sub}</p>
                            <span style={button}>{trade.cta}</span>
                        </div>
                        {banner && !phone ? null : (
                            <Art icon={Icon} tone={banner ? { ...tone, main: tone.on, on: tone.main } : tone} style={{ height: phone ? '11.5em' : '100%', maxHeight: phone ? 'none' : '19em', marginTop: phone ? '1.8em' : 0 }} />
                        )}
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: phone ? '1fr' : 'repeat(3, 1fr)', gap: phone ? '.7em' : '1.4em', padding: phone ? '1.2em 1.4em' : '1.8em 3em 2.2em' }}>
                    {trade.items.map(([label, detail, icon]) => (
                        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '1em', padding: '.9em', borderRadius: '.9em', background: tone.soft }}>
                            <span style={{ display: 'grid', placeItems: 'center', width: '3em', height: '3em', borderRadius: '.7em', background: tone.main, color: tone.on, flexShrink: 0 }}>{React.createElement(icon, { style: { width: '1.6em', height: '1.6em' } })}</span>
                            <span><b style={{ display: 'block', fontWeight: 600 }}>{label}</b>{detail}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const BrandPreview = () => {
    const [tradeId, setTradeId] = useState(TRADES[0].id);
    const [toneId, setToneId] = useState(TRADES[0].tone);
    const [typed, setTyped] = useState('');
    const trade = TRADES.find((t) => t.id === tradeId);
    const tone = TONES[toneId];
    const name = typed.trim() || trade.name;
    const article = /^[aeiou]/i.test(trade.label) ? 'an' : 'a';
    const brief = `I would like a website for ${typed.trim() || 'my business'}, ${article} ${trade.label.toLowerCase()} business. I liked the ${tone.label} colours in your preview.`;
    const query = new URLSearchParams({ type: 'Web platform', brief });

    return (
        <div>
            <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
                <label className="block font-semibold lg:col-span-3">
                    Your business name
                    <input className="ex-field text-lg font-normal" value={typed} maxLength={28} onChange={(e) => setTyped(e.target.value)} placeholder={trade.name} autoComplete="organization" />
                </label>
                <fieldset className="min-w-0 lg:col-span-6">
                    <legend className="font-semibold">What you do</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {TRADES.map((t) => (
                            <button key={t.id} type="button" aria-pressed={t.id === tradeId} onClick={() => { setTradeId(t.id); setToneId(t.tone); }} className={`ex-btn ex-btn--sm ${t.id === tradeId ? 'bg-ex-ink text-ex-bg' : 'ex-btn--ghost'}`}>{t.label}</button>
                        ))}
                    </div>
                </fieldset>
                <fieldset className="lg:col-span-3">
                    <legend className="font-semibold">Colours</legend>
                    <div className="mt-2 flex flex-wrap">
                        {Object.entries(TONES).map(([id, t]) => (
                            <button key={id} type="button" aria-label={t.label} aria-pressed={id === toneId} onClick={() => setToneId(id)} className={`grid h-11 w-11 place-items-center rounded-lg border-2 ${id === toneId ? 'border-ex-ink' : 'border-transparent'}`}>
                                <span className="h-7 w-7 rounded-md" style={{ background: `linear-gradient(135deg, ${t.main} 50%, ${t.ink === '#f2f3f5' ? t.bg : t.soft} 50%)` }} />
                            </button>
                        ))}
                    </div>
                </fieldset>
            </div>

            <div role="img" aria-label={`Sample website for ${name}: ${trade.head}`} className="mt-10 flex items-end justify-center gap-8 lg:gap-10">
                <div aria-hidden="true" className="min-w-0 flex-1 overflow-hidden rounded-xl ring-1 ring-ex-line shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] max-md:hidden">
                    <Site trade={trade} tone={tone} name={name} />
                </div>
                <div aria-hidden="true" className="w-full max-w-[19rem] shrink-0 overflow-hidden rounded-[2rem] border-[7px] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.55)] md:w-[27%] md:max-w-[17rem]" style={{ borderColor: '#17191b' }}>
                    <Site trade={trade} tone={tone} name={name} phone />
                </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Btn to={`/enitexa.ai/contact?${query}`}>Build this for me <ArrowRight className="h-4 w-4" aria-hidden="true" /></Btn>
                <p className="text-ex-muted">A quick sample. Yours would be designed from scratch, with your own photos and content.</p>
            </div>
        </div>
    );
};

export default BrandPreview;
