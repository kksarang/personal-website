import React from 'react';
import { Link } from 'react-router-dom';
import { productDetails, statusNotes } from '../../../data/enitexaProducts';
import { products } from '../../../data/enitexaShowcase';

const COLORS = { multistore: '#ff6a2b', cleanso: '#ffd24a' };
const SHOTS = { multistore: '/assets/multistore/web-dashboard.webp', cleanso: '/assets/work/products/cleanso-dashboard.webp' };
const kinds = { multistore: 'Run any business', cleanso: 'Run a laundry', bakery: 'Run a bakery', infopark: 'Jobs and learning', erp: 'Run a company', saas: 'Start a SaaS', ai: 'Plan a project' };

/** Every product at a glance, each in its own colour. */
const ProductIndex = () => (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-10 lg:gap-4">
        {products.map((p, i) => {
            const big = i < 2;
            return (
                <li key={p.id} className={big ? 'col-span-2 lg:col-span-5' : `lg:col-span-2 ${i === products.length - 1 ? 'max-lg:col-span-2' : ''}`}>
                    <Link to={`/enitexa.ai/products#${p.id}`} title={statusNotes[p.status]} className={`group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] ${big ? 'min-h-[17rem]' : 'min-h-[13rem]'}`} style={{ background: COLORS[p.id] || productDetails[p.id].color, color: '#14110d' }}>
                        <span className={big ? 'p-5 sm:p-7' : 'p-4 sm:p-5'}><b className={`ex-display block font-bold leading-tight ${big ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>{productDetails[p.id].short}</b><span className={big ? 'text-lg' : ''}>{kinds[p.id]}</span></span>
                        <img src={SHOTS[p.id] || productDetails[p.id].screens[0].image} alt="" width="1440" height="900" className={`absolute rounded-tl-xl object-cover object-left-top transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 motion-reduce:transition-none ${big ? 'left-[34%] top-[46%] w-[72%]' : 'left-[18%] top-[52%] w-[95%]'}`} style={{ boxShadow: '0 20px 50px -20px rgba(0,0,0,.6)' }} />
                    </Link>
                </li>
            );
        })}
    </ul>
);

export default ProductIndex;
