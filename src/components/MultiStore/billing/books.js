/** The arithmetic behind the billing demo. Prices include tax, as on most shop shelves in India. */
export const METHODS = ['UPI', 'Cash', 'Card'];
export const RATES = [0, 5, 18];
const DAY = 86400000;

const paise = (n) => Math.round(n * 100) / 100;
/** ₹1,234 or ₹1,234.50: paise only when there are any. */
export const money = (n) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const day = (at) => new Date(at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
export const dayTime = (at) => new Date(at).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

/** Every figure on a bill comes from its lines, so the parts always add up to the total. */
export const work = (b) => {
    const sub = b.lines.reduce((n, l) => n + l.price * l.qty, 0);
    const total = Math.max(0, sub - (b.off || 0));
    const base = paise(total / (1 + (b.rate || 0) / 100));
    const tax = paise(total - base);
    const half = paise(tax / 2);
    return { sub, total, base, tax, cgst: half, sgst: paise(tax - half), due: b.returned ? 0 : Math.max(0, total - b.paid) };
};
export const stateOf = (b) => (b.returned ? 'Returned' : work(b).due ? 'Due' : 'Paid');

const PEOPLE = ['Walk-in customer', 'Walk-in customer', 'Walk-in customer', 'City Cafe', 'Green Hostel', 'Lake View Office', 'Town Tuition Centre'];
const startOfDay = (at) => { const d = new Date(at); d.setHours(0, 0, 0, 0); return d.getTime(); };

/** Thirty days of made-up bills. The same every time, apart from the dates. */
export const sampleBills = (items, now) => {
    let seed = 7;
    const next = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
    const today = startOfDay(now);
    const list = [];
    for (let back = 29; back >= 0; back -= 1) {
        const start = today - back * DAY;
        const count = 2 + next(3) + ([0, 6].includes(new Date(start).getDay()) ? 2 : 0);
        for (let i = 0; i < count; i += 1) {
            const lines = [];
            const size = 1 + next(4);
            for (let k = 0; k < size; k += 1) {
                const item = items[next(items.length)];
                if (!lines.some((l) => l.name === item.name)) lines.push({ name: item.name, price: item.price, qty: 1 + next(5) });
            }
            const customer = PEOPLE[next(PEOPLE.length)];
            const sub = lines.reduce((n, l) => n + l.price * l.qty, 0);
            const off = next(6) === 0 ? Math.round(sub * 0.05) : 0;
            const onAccount = customer !== PEOPLE[0] && next(4) === 0;
            const at = back ? start + (9 + (i * 11) / count) * 3600000 + next(50) * 60000 : Math.max(start, now - (count - i) * 25 * 60000);
            list.push({ customer: { name: customer }, lines, off, rate: 5, method: METHODS[next(8) % 3], paid: onAccount ? Math.round((sub - off) * (next(2) ? 0.5 : 0)) : sub - off, returned: next(24) === 0, at });
        }
    }
    return list.map((b, i) => ({ ...b, no: `INV-${1001 + i}` }));
};

export const sampleExpenses = (now) => [
    [0, 'Milk and vegetables', 640], [1, 'Gas cylinder', 1850], [3, 'Packing material', 420], [6, 'Electricity', 2300], [9, 'Repair', 700], [15, 'Internet', 799], [22, 'Cleaning', 550],
].map(([back, name, amount], i) => ({ id: i, at: now - back * DAY, name, amount }));

export const PERIODS = [['1', 'Today'], ['7', '7 days'], ['30', '30 days']];
const sum = (list, f) => paise(list.reduce((n, x) => n + f(x), 0));

export const report = (bills, expenses, days, now) => {
    const from = startOfDay(now) - (days - 1) * DAY;
    const mine = bills.filter((b) => b.at >= from).map((b) => ({ ...b, ...work(b) }));
    const kept = mine.filter((b) => !b.returned);
    const spent = expenses.filter((e) => e.at >= from);
    const byDay = Array.from({ length: days }, (_, i) => {
        const start = startOfDay(from + i * DAY + DAY / 2);
        const list = kept.filter((b) => startOfDay(b.at) === start);
        return { at: start, bills: list.length, sales: sum(list, (b) => b.total), tax: sum(list, (b) => b.tax) };
    });
    const items = {};
    kept.forEach((b) => b.lines.forEach((l) => { const x = items[l.name] || (items[l.name] = { name: l.name, qty: 0, amount: 0 }); x.qty += l.qty; x.amount += l.qty * l.price; }));
    const dues = {};
    bills.forEach((b) => { const { due } = work(b); if (due) { const x = dues[b.customer.name] || (dues[b.customer.name] = { name: b.customer.name, bills: 0, due: 0, since: b.at }); x.bills += 1; x.due += due; x.since = Math.min(x.since, b.at); } });
    const sales = sum(kept, (b) => b.total);
    const spend = sum(spent, (e) => e.amount);
    return {
        count: kept.length, sales, spend, left: paise(sales - spend),
        collected: sum(kept, (b) => b.paid), due: sum(kept, (b) => b.due), tax: sum(kept, (b) => b.tax),
        returns: sum(mine.filter((b) => b.returned), (b) => b.total),
        byDay,
        items: Object.values(items).sort((a, b) => b.amount - a.amount),
        methods: METHODS.map((name) => { const list = kept.filter((b) => b.method === name && b.paid); return { name, bills: list.length, amount: sum(list, (b) => b.paid) }; }),
        dues: Object.values(dues).sort((a, b) => b.due - a.due),
        rates: RATES.map((rate) => { const list = kept.filter((b) => b.rate === rate); return { rate, base: sum(list, (b) => b.base), cgst: sum(list, (b) => b.cgst), sgst: sum(list, (b) => b.sgst), total: sum(list, (b) => b.total) }; }).filter((r) => r.total),
    };
};

/** The tables a report can show. num marks the columns that are money or counts. */
export const TABLES = {
    Sales: (r) => ({ head: ['Day', 'Bills', 'Sales', 'Tax inside'], rows: r.byDay.filter((d) => d.bills).reverse().map((d) => [day(d.at), d.bills, d.sales, d.tax]), foot: ['Total', r.count, r.sales, r.tax] }),
    Items: (r) => ({ head: ['Item', 'Sold', 'Before discount'], rows: r.items.map((i) => [i.name, i.qty, i.amount]), foot: ['Total', r.items.reduce((n, i) => n + i.qty, 0), r.items.reduce((n, i) => n + i.amount, 0)] }),
    Payments: (r) => ({ head: ['Paid by', 'Bills', 'Received'], rows: r.methods.map((m) => [m.name, m.bills, m.amount]), foot: ['Total', r.methods.reduce((n, m) => n + m.bills, 0), r.collected] }),
    Dues: (r) => ({ head: ['Customer', 'Bills', 'Still to pay'], rows: r.dues.map((d) => [`${d.name}, since ${day(d.since)}`, d.bills, d.due]), foot: ['Total', r.dues.reduce((n, d) => n + d.bills, 0), r.dues.reduce((n, d) => n + d.due, 0)] }),
    GST: (r) => ({ head: ['Rate', 'Taxable', 'CGST', 'SGST'], rows: r.rates.map((x) => [`${x.rate}%`, x.base, x.cgst, x.sgst]), foot: ['Total', sum(r.rates, (x) => x.base), sum(r.rates, (x) => x.cgst), sum(r.rates, (x) => x.sgst)] }),
};

/** A cell that starts like a formula gets a quote, so Excel shows it as text. */
const cell = (v) => { const t = typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
export const toCsv = ({ head, rows, foot }) => `\ufeff${[head, ...rows, foot].map((r) => r.map(cell).join(',')).join('\r\n')}`;
export const saveFile = (name, text) => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const safe = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/** Opens the browser's print window, where the bill can also be saved as a PDF. */
export const printBill = (b, shop) => {
    const w = work(b);
    const line = (k, v, strong) => `<tr${strong ? ' class="t"' : ''}><td colspan="3">${k}</td><td>${v}</td></tr>`;
    const html = `<!doctype html><meta charset="utf-8"><title>${safe(b.no)}</title><style>body{font:15px/1.5 "Instrument Sans",system-ui,sans-serif;color:#0c1430;max-width:640px;margin:32px auto;padding:0 20px}h1{font-size:28px;margin:0}header{display:flex;justify-content:space-between;border-bottom:3px solid #d63a02;padding-bottom:14px;margin-bottom:14px}table{width:100%;border-collapse:collapse;margin-top:18px}th{text-align:left}th,td{padding:7px 0;border-bottom:1px solid #d9dfee}td:nth-child(n+2),th:nth-child(n+2){text-align:right}tfoot td:last-child{text-align:right}tfoot td:first-child{text-align:left}.t td{font-size:20px;font-weight:700}small{color:#4b5675}</style><header><div><h1>${safe(shop)}</h1><small>Sample bill, not a tax invoice</small></div><div style="text-align:right"><b>${safe(b.no)}</b><br>${safe(dayTime(b.at))}</div></header><b>${safe(b.customer.name)}</b>${b.customer.phone ? `<br>${safe(b.customer.phone)}` : ''}${b.customer.gstin ? `<br>GSTIN ${safe(b.customer.gstin)}` : ''}<table><thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr></thead><tbody>${b.lines.map((l) => `<tr><td>${safe(l.name)}</td><td>${l.qty}</td><td>${money(l.price)}</td><td>${money(l.price * l.qty)}</td></tr>`).join('')}</tbody><tfoot>${b.off ? line('Discount', `−${money(b.off)}`) : ''}${b.rate ? line(`Taxable value`, money(w.base)) + line(`CGST ${b.rate / 2}%`, money(w.cgst)) + line(`SGST ${b.rate / 2}%`, money(w.sgst)) : ''}${line('Total', money(w.total), true)}${b.returned ? line('Returned', `−${money(w.total)}`) : line(`Paid${b.paid ? ` by ${safe(b.method)}` : ''}`, money(b.paid))}${w.due ? line('Still to pay', money(w.due), true) : ''}</tfoot></table>`;
    document.getElementById('bill-print')?.remove();
    const frame = Object.assign(document.createElement('iframe'), { id: 'bill-print', title: 'Bill to print', srcdoc: html });
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden';
    frame.onload = () => { frame.contentWindow.focus(); frame.contentWindow.print(); };
    document.body.append(frame);
};

/** WhatsApp message. A ten-digit number is taken as an Indian one. */
export const shareLink = (b, shop) => {
    const w = work(b);
    const digits = (b.customer.phone || '').replace(/\D/g, '');
    const text = [`${shop}, bill ${b.no}`, ...b.lines.map((l) => `${l.qty} x ${l.name}: ${money(l.price * l.qty)}`), b.off ? `Discount: ${money(b.off)}` : '', `Total: ${money(w.total)}`, w.due ? `Still to pay: ${money(w.due)}` : 'Paid. Thank you.'].filter(Boolean).join('\n');
    return `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}?text=${encodeURIComponent(text)}`;
};
