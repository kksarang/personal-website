import { useEffect, useState, useSyncExternalStore } from 'react';
import { counters } from '../../../data/multistorePos';

/** One small shared "server" for the live demo. It sits in this browser's storage, so every open tab
 *  or window of the demo sees a change at once. Nothing leaves the device. */
const KEY = 'multistore-live';
export const SHOPS = ['restaurant', 'grocery', 'laundry'].map((id) => counters.find((c) => c.id === id));
export const TRIP = 18000; // ms the sample ride takes

const fresh = (shop = 'restaurant') => ({ shop, next: 101, open: true, soldOut: [], orders: [], log: [] });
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
export const asBill = (o) => ({ no: `INV-${o.id}`, at: o.times.done, customer: { name: o.kind === 'app' ? 'App customer' : o.kind === 'delivery' ? 'Phone customer' : 'Walk-in customer' }, lines: o.lines, off: o.off || 0, rate: 5, method: o.pay, paid: o.total, returned: Boolean(o.returned) });
export const listText = (lines) => lines.map((l) => `${l.qty} × ${l.name}`).join(', ');
