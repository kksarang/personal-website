import React from 'react';
import { useNavigate } from 'react-router-dom';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import ProductRow from '../../components/KkSystems/ProductRow';
import { products } from '../../data/enitexaShowcase';

export default function Products() {
    const navigate = useNavigate();
    return (
        <EnitexaPageShell
            title="Software we make ourselves"
            subtitle="Start from one of our products and we will shape it around your business. Every demo here opens in your browser."
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <div className="space-y-20 border-t border-ex-line pt-16 sm:space-y-28 sm:pt-20">
                {products.map((product, i) => (
                    <ProductRow key={product.id} product={product} flip={i % 2 === 1} detailed />
                ))}
            </div>
        </EnitexaPageShell>
    );
}
