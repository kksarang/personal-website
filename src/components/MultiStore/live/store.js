import { useEffect, useState, useSyncExternalStore } from 'react';
import { counters } from '../../../data/multistorePos';

/** One small shared "server" for the live demo. It sits in this browser's storage, so every open tab
 *  or window of the demo sees a change at once. Nothing leaves the device. */
const KEY = 'multistore-live-2';
export const SHOPS = ['restaurant', 'grocery', 'laundry'].map((id) => counters.find((c) => c.id === id));
export const TRIP = 18000; // ms the sample ride takes

export const FEE = 35; // what the sample shop pays its rider for a delivery

/** Sample people for orders: [name, place, address, note for the rider, km]. */
const PEOPLE = [
    ['Anu Thomas', 'Kakkanad', 'Flat 4B, Lake View, Seaport Road', 'Call when you reach the gate', 2.4],
    ['Joseph K', 'Vazhakkala', 'House 12, Church Lane', 'Leave it with the security desk', 3.1],
    ['Fathima S', 'Thrikkakara', 'Second floor, above City Bakery', 'Please do not ring the bell', 1.8],
    ['Nikhil R', 'Padamugal', 'Villa 7, Green Park', 'Blue gate on the left', 4.2],
    ['Sneha M', 'CSEZ', 'Tower 2, reception', 'Ask for Sneha at the desk', 2.9],
];
export const personOf = (id) => { const [name, place, address, tip, km] = PEOPLE[id % PEOPLE.length]; return { name, place, address, tip, km }; };

/** A shop that has already been open for an hour, so no screen starts empty. */
const fresh = (shop = 'restaurant') => {
    const items = SHOPS.find((s) => s.id === shop).items;
    const row = (id, kind, status, minutes, pay, picks, stars) => {
        const lines = picks.map(([i, qty]) => ({ name: items[i].name, price: items[i].price, qty }));
        const at = Date.now() - minutes * 6e4;
        return { id, kind, lines, off: 0, total: lines.reduce((n, l) => n + l.price * l.qty, 0), pay, status, sample: true, code: String(1000 + ((id * 7919) % 9000)), times: { new: at, [status]: at + 12e4 }, ...(stars ? { stars } : {}) };
    };
    const orders = [
        row(93, 'counter', 'done', 58, 'UPI', [[1, 2]]), row(94, 'delivery', 'done', 52, 'Cash', [[0, 1], [6, 1]], 5), row(95, 'counter', 'done', 44, 'Card', [[2, 1], [9, 2]]),
        row(96, 'delivery', 'done', 37, 'UPI', [[0, 2]], 4), row(97, 'counter', 'done', 25, 'Cash', [[3, 4], [7, 1]]), row(98, 'delivery', 'done', 19, 'Cash', [[1, 2], [10, 2]], 5),
        row(99, 'delivery', 'ready', 9, 'UPI', [[2, 1], [6, 1]]), row(100, 'delivery', 'preparing', 5, 'Cash', [[0, 1], [9, 1]]),
    ];
    const log = [['Counter', 'finished order 99', 7], ['Counter', 'made order 100 for delivery', 5], ['Partner', 'delivered order 98', 17], ['Counter', 'closed bill 97', 23]].map(([who, text, m]) => ({ at: Date.now() - m * 6e4, who, text })).sort((a, b) => b.at - a.at);
    return { shop, next: 101, open: true, soldOut: [], orders, log, handed: 0 };
};
const load = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY));
        return saved && SHOPS.some((s) => s.id === saved.shop) && Array.isArray(saved.orders) ? saved : fresh();
    } catch { return fresh(); }
};

let state = load();
const listeners = new Set();
const tell = () => listeners.forEach((f) => f());
const write = (next) => {
    state = next;
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage is off: the demo still works in this tab */ }
    tell();
};
window.addEventListener('storage', (e) => { if (e.key === KEY) { state = load(); tell(); } });

const note = (s, who, text) => ({ ...s, log: [{ at: Date.now(), who, text }, ...s.log].slice(0, 30) });
const move = (id, from, changes, who, text) => {
    const order = state.orders.find((o) => o.id === id);
    if (!order || order.status !== from) return;
    write(note({ ...state, orders: state.orders.map((o) => (o.id === id ? { ...o, ...changes, times: { ...o.times, [changes.status]: Date.now() } } : o)) }, who, text));
};

export const actions = {
    /** kind: app (customer), delivery (made at the counter for delivery) or counter (paid and taken away) */
    order: (kind, lines, pay, off = 0) => {
        const id = state.next;
        const total = lines.reduce((n, l) => n + l.price * l.qty, 0) - off;
        const status = { app: 'new', delivery: 'preparing', counter: 'done' }[kind];
        const order = { id, kind, lines, off, total, pay, status, code: String(1000 + ((id * 7919) % 9000)), times: { new: Date.now(), [status]: Date.now() } };
        const text = { app: `sent order ${id}`, delivery: `made order ${id} for delivery`, counter: `closed bill ${id}` }[kind];
        write(note({ ...state, next: id + 1, orders: [...state.orders, order] }, kind === 'app' ? 'Customer' : 'Counter', text));
        return id;
    },
    accept: (id) => move(id, 'new', { status: 'preparing' }, 'Counter', `accepted order ${id}`),
    decline: (id) => move(id, 'new', { status: 'declined' }, 'Counter', `could not take order ${id}`),
    ready: (id) => move(id, 'preparing', { status: 'ready' }, 'Counter', `finished order ${id}`),
    pick: (id) => move(id, 'ready', { status: 'onway' }, 'Partner', `picked up order ${id}`),
    deliver: (id) => move(id, 'onway', { status: 'done' }, 'Partner', `delivered order ${id}`),
    rate: (id, stars) => {
        const order = state.orders.find((o) => o.id === id);
        if (order?.status !== 'done' || order.stars) return;
        write(note({ ...state, orders: state.orders.map((o) => (o.id === id ? { ...o, stars } : o)) }, 'Customer', `gave order ${id} ${stars} of 5`));
    },
    giveBack: (id) => {
        const order = state.orders.find((o) => o.id === id);
        if (order?.status !== 'done' || order.returned) return;
        write(note({ ...state, orders: state.orders.map((o) => (o.id === id ? { ...o, returned: true } : o)) }, 'Manager', `returned the money for ${id}`));
    },
    /** The rider tells the shop about a problem; the manager sees it at once. */
    problem: (id, text) => write(note(state, 'Partner', `order ${id}: ${text}`)),
    handOver: (amount) => write(note({ ...state, handed: state.handed + amount }, 'Partner', `gave ${amount} rupees in cash to the counter`)),
    toggleOpen: () => write(note({ ...state, open: !state.open }, 'Manager', state.open ? 'stopped app orders' : 'started app orders')),
    toggleItem: (name) => {
        const out = state.soldOut.includes(name);
        write(note({ ...state, soldOut: out ? state.soldOut.filter((n) => n !== name) : [...state.soldOut, name] }, 'Manager', out ? `put ${name} back` : `marked ${name} sold out`));
    },
    reset: (shop) => write(fresh(shop || state.shop)),
};

export const useLive = () => useSyncExternalStore((f) => { listeners.add(f); return () => listeners.delete(f); }, () => state);

/** The current time, ticking while the screen is open. */
export const useNow = (every = 1000) => {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => { const id = setInterval(() => setNow(Date.now()), every); return () => clearInterval(id); }, [every]);
    return now;
};

export const ago = (now, at) => {
    const s = Math.max(0, Math.round((now - at) / 1000));
    return s < 3 ? 'now' : s < 60 ? `${s} s ago` : `${Math.floor(s / 60)} min ago`;
};
/** A finished order as a bill, in the shape the billing screens use. */
export const asBill = (o) => ({ no: `INV-${o.id}`, at: o.times.done, customer: { name: o.kind === 'counter' ? 'Walk-in customer' : personOf(o.id).name }, lines: o.lines, off: o.off || 0, rate: 5, method: o.pay, paid: o.total, returned: Boolean(o.returned) });
export const listText = (lines) => lines.map((l) => `${l.qty} × ${l.name}`).join(', ');
