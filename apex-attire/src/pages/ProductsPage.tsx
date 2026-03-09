import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { allProducts, type Product } from '../data/products';
import { useCart } from '../context/CartContext';

export const ProductsPage: React.FC = () => {
    const { addToCart } = useCart();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('ALL');

    // Quick Shop State
    const [quickShopProduct, setQuickShopProduct] = useState<Product | null>(null);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [showToast, setShowToast] = useState(false);
    const sizes = ['S', 'M', 'L', 'XL'];

    const categories = ['ALL', 'HOODIES', 'T-SHIRTS', 'JACKETS', 'PANTS', 'ACCESSORIES'];

    // Filter logic
    const filteredProducts = allProducts.filter(product => {
        const matchesCategory = activeCategory === 'ALL' || product.name.toUpperCase().includes(activeCategory);
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setQuickShopProduct(product);
        setSelectedSize(null);
        setError(null);
    };

    const confirmQuickAdd = () => {
        if (!quickShopProduct) return;
        if (!selectedSize) {
            setError('Please select a size to continue.');
            return;
        }

        addToCart({
            id: quickShopProduct.id,
            name: quickShopProduct.name,
            price: quickShopProduct.price,
            image: quickShopProduct.image,
            size: selectedSize,
            quantity: 1
        });

        setQuickShopProduct(null);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <section className="min-h-screen bg-obsidian text-pureWhite flex flex-col items-center py-32 px-4 md:px-6 lg:px-12 relative z-10 w-full">

            {/* Header / Title */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[1500px] flex flex-col items-center text-center mb-16 space-y-4"
            >
                <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter">
                    THE COLLECTION
                </h1>
                <p className="font-mono text-sm text-silver/60 uppercase tracking-widest max-w-xl leading-relaxed">
                    Explore our complete curated selection of heavyweight luxury garments and premium accessories.
                </p>
            </motion.div>

            {/* Filters & Search Bar Section */}
            <div className="w-full max-w-[1500px] flex flex-col md:flex-row justify-between items-center gap-6 mb-16 border-b border-white/5 pb-8 mt-4 sticky top-[70px] z-40 bg-obsidian/80 backdrop-blur-xl pt-4">

                {/* Category Pills */}
                <div className="flex flex-nowrap md:flex-wrap items-center justify-start gap-2 md:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory w-full md:w-auto px-1 pb-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            data-cursor="FILTER"
                            className={`snap-center font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] px-4 md:px-6 py-2.5 md:py-3 rounded-full transition-all duration-300 whitespace-nowrap cursor-none flex-shrink-0 ${activeCategory === cat
                                ? 'bg-pureWhite text-obsidian font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                                : 'bg-white/5 text-silver/70 border border-white/10 hover:border-white/30 hover:text-pureWhite'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-72 max-w-sm group">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-silver/50 group-focus-within:text-pureWhite transition-colors">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="SEARCH PRODUCTS..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded-full py-3.5 pl-11 pr-4 font-mono text-[10px] text-pureWhite uppercase tracking-[0.2em] placeholder-silver/40 focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 transition-all cursor-text"
                    />
                </div>
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-silver/50"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-16 h-16 mb-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                    <p className="font-mono text-sm uppercase tracking-widest">No products found matching your search.</p>
                </motion.div>
            )}

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 w-full max-w-[1500px]">
                <AnimatePresence>
                    {filteredProducts.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.5, delay: idx * 0.05 }}
                        >
                            <Link to={`/product/${product.id}`} className="group flex flex-col items-center relative overflow-hidden rounded-sm cursor-none">
                                <div data-cursor="VIEW" className="w-full aspect-[3/4] overflow-hidden bg-[#050505] relative border border-[#141414] group-hover:border-[#333] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.06)] transition-all duration-[1s] ease-[0.16,1,0.3,1]">

                                    <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[80%] h-[20%] bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.04)_0%,_rgba(0,0,0,0)_70%)] blur-md z-0 pointer-events-none" />

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover object-center scale-[1.01] group-hover:scale-[1.05] transition-transform duration-[1.2s] ease-[0.16,1,0.3,1] pointer-events-auto relative z-10"
                                    />

                                    <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none z-10" />

                                    <div className="absolute bottom-0 left-0 w-full flex flex-col items-center gap-1 text-center px-4 pb-6 z-20 pointer-events-none">
                                        <h3 className="font-mono font-light text-[11px] md:text-sm text-pureWhite uppercase tracking-[0.2em] drop-shadow-md">
                                            {product.name}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            {product.originalPrice && (
                                                <span className="font-mono font-extralight text-[9px] md:text-[10px] text-neutral-500 line-through tracking-[0.2em]">{product.originalPrice}</span>
                                            )}
                                            <span className={`font-mono font-medium text-[10px] md:text-xs tracking-[0.3em] ${product.originalPrice ? 'text-red-400' : 'text-silver/80'}`}>{product.price}</span>
                                        </div>
                                    </div>

                                    {/* Quick Shop Icon (Hover Only) */}
                                    <button
                                        onClick={(e) => handleQuickAdd(product, e)}
                                        data-cursor="QUICK SHOP"
                                        className="absolute bottom-4 right-4 z-30 w-10 h-10 bg-black/60 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-black hover:scale-110 cursor-none"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                        </svg>
                                    </button>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Quick View Modal Replicated for Consistency */}
            <AnimatePresence>
                {quickShopProduct && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setQuickShopProduct(null)}
                            className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm cursor-none"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[111] w-[90%] max-w-md bg-obsidian border border-white/10 shadow-2xl overflow-hidden cursor-auto"
                        >
                            {/* Header Image (Small Banner) */}
                            <div className="w-full h-40 bg-neutral-900 relative">
                                <img src={quickShopProduct.image} alt={quickShopProduct.name} className="w-full h-full object-cover object-center opacity-60" />
                                <button
                                    onClick={() => setQuickShopProduct(null)}
                                    data-cursor="CLOSE"
                                    className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-none z-10"
                                >
                                    ✕
                                </button>
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-obsidian to-transparent" />
                            </div>

                            <div className="px-8 pt-4 pb-8">
                                <h3 className="font-display text-2xl uppercase tracking-widest text-pureWhite mb-1">
                                    {quickShopProduct.name}
                                </h3>
                                <div className="flex items-center gap-3 mb-6 font-mono text-sm tracking-widest">
                                    {quickShopProduct.originalPrice && (
                                        <span className="text-neutral-500 line-through">{quickShopProduct.originalPrice}</span>
                                    )}
                                    <span className={quickShopProduct.originalPrice ? 'text-red-400' : 'text-silver/80'}>
                                        {quickShopProduct.price}
                                    </span>
                                </div>

                                <div className="mb-6">
                                    <span className="font-mono text-xs uppercase tracking-widest text-silver/60 block mb-3">Select Size</span>
                                    <div className="grid grid-cols-4 gap-2">
                                        {sizes.map((size) => (
                                            <button
                                                key={size}
                                                onClick={() => {
                                                    setSelectedSize(size);
                                                    setError(null);
                                                }}
                                                data-cursor="SELECT"
                                                className={`py-3 text-xs font-mono uppercase tracking-widest border transition-all cursor-none ${selectedSize === size
                                                    ? 'border-pureWhite bg-pureWhite text-obsidian'
                                                    : 'border-white/10 text-silver/80 hover:border-white/40 hover:text-white'
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                    {error && (
                                        <p className="font-mono text-[10px] text-red-500 uppercase tracking-widest mt-3">{error}</p>
                                    )}
                                </div>

                                <button
                                    onClick={confirmQuickAdd}
                                    data-cursor="ADD"
                                    className="w-full py-4 bg-pureWhite text-obsidian text-sm font-black uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] cursor-none"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Quick Shop Success Toast */}
            <AnimatePresence>
                {showToast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: 50, x: '-50%' }}
                        className="fixed bottom-10 left-1/2 z-[120] bg-pureWhite text-obsidian px-8 py-4 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest shadow-2xl"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        Added to Cart
                    </motion.div>
                )}
            </AnimatePresence>

        </section>
    );
};
