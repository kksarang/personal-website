import React from 'react';
import { MessageCircle, Printer } from 'lucide-react';
import { dayTime, money, printBill, shareLink, stateOf, work } from './books';

const Row = ({ name, children, strong }) => <div className={`flex justify-between gap-4 ${strong ? 'border-t border-ex-line pt-2 text-xl font-bold' : ''}`}><dt>{name}</dt><dd className="tabular-nums">{children}</dd></div>;

/** One bill on paper, with print and WhatsApp. `children` adds more actions. */
const Bill = ({ bill, shop, children }) => {
    const w = work(bill);
    return (
        <article aria-label={`Bill ${bill.no}`}>
            <div className="border-t-4 border-ex-accent bg-ex-bg p-4 shadow-[0_6px_24px_-10px_rgba(12,20,48,0.4)] sm:p-5">
                <div className="flex justify-between gap-4"><div><p className="ex-display text-2xl font-bold leading-tight">{shop}</p><p className="text-ex-muted">{bill.customer.name}</p>{bill.customer.phone ? <p className="text-ex-muted">{bill.customer.phone}</p> : null}{bill.customer.gstin ? <p className="text-ex-muted">GSTIN {bill.customer.gstin}</p> : null}</div><div className="text-right"><p className="font-bold">{bill.no}</p><p className="text-ex-muted">{dayTime(bill.at)}</p></div></div>
                <table className="mt-4 !table w-full"><thead className="sr-only"><tr><th scope="col">Item</th><th scope="col">Amount</th></tr></thead><tbody>{bill.lines.map((l) => <tr key={l.name} className="border-t border-ex-line"><td className="py-1.5 pr-3">{l.name}<span className="ml-2 text-ex-muted">{l.qty} × {money(l.price)}</span></td><td className="text-right tabular-nums">{money(l.price * l.qty)}</td></tr>)}</tbody></table>
                <dl className="mt-2 space-y-1 border-t border-ex-line pt-3">
                    {bill.off ? <Row name="Discount">−{money(bill.off)}</Row> : null}
                    <Row name="Total" strong>{money(w.total)}</Row>
                    {bill.rate ? <><Row name="Taxable value inside">{money(w.base)}</Row><Row name={`CGST ${bill.rate / 2}%`}>{money(w.cgst)}</Row><Row name={`SGST ${bill.rate / 2}%`}>{money(w.sgst)}</Row></> : null}
                    {bill.returned ? <Row name="Returned to customer">−{money(w.total)}</Row> : <Row name={bill.paid ? `Paid by ${bill.method}` : 'Paid'}>{money(bill.paid)}</Row>}
                    {w.due ? <Row name="Still to pay" strong>{money(w.due)}</Row> : null}
                </dl>
                <p className="mt-3 text-ex-muted">{stateOf(bill)}. Sample bill, not a tax invoice.</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
                {children}
                <button type="button" onClick={() => printBill(bill, shop)} className="flex min-h-11 items-center gap-2 rounded-lg bg-ex-surface-2 px-4 font-semibold"><Printer className="h-4 w-4" aria-hidden="true" />Print or PDF</button>
                <a href={shareLink(bill, shop)} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 rounded-lg bg-ex-surface-2 px-4 font-semibold"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp</a>
            </div>
        </article>
    );
};

export default Bill;
