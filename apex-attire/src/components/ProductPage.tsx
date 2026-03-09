import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById, getSimilarProducts } from '../data/products';

export const ProductPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { addToCart } = useCart();

    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [showToast, setShowToast] = useState(false);

    // Reset state when ID changes by keeping track of previous ID
    const [prevId, setPrevId] = useState(id);
    if (id !== prevId) {
        setPrevId(id);
        setSelectedSize(null);
        setError(null);
        setShowToast(false);
    }

    const product = id ? getProductById(id) : undefined;

    if (!product) {
        return (
            <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center text-pureWhite">
                <h1 className="text-4xl font-display uppercase tracking-widest mb-6">Product Not Found</h1>
                <Link to="/" className="text-sm font-mono tracking-widest border border-white/20 px-6 py-2 hover:bg-white hover:text-black transition-colors">RETURN HOME</Link>
            </div>
        );
    }

    const sizes = ['S', 'M', 'L', 'XL'];
    const similarProducts = getSimilarProducts(product.id);

    const handleAddToCart = () => {
        if (!selectedSize) {
            setError('Please select a size to continue.');
            return;
        }
        setError(null);

        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedSize,
            quantity: 1
        });

        // Show success toast
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);

        // Optionally auto-open cart: toggleCart();
    };

    return (
        <section className="min-h-screen bg-obsidian text-pureWhite flex flex-col items-center py-24 md:py-32 px-4 md:px-6 lg:px-12 relative z-10 w-full" id="product-page">

            {/* Toast Notification */}
            <AnimatePresence>
                {showToast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: 50, x: '-50%' }}
                        className="fixed bottom-10 left-1/2 z-50 bg-pureWhite text-obsidian px-8 py-4 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest shadow-2xl"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        Added to Cart
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Product Area */}
            <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start mt-10">
                {/* Product Image */}
                <motion.div
                    key={product.image} // Re-animate on change
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] overflow-hidden bg-neutral-900 rounded-sm"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center lg:object-top"
                    />
                </motion.div>

                {/* Product Info */}
                <motion.div
                    key={product.name} // Re-animate on change
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col space-y-10"
                >
                    <div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-6 leading-[0.9]">
                            {product.name}
                        </h1>
                        <div className="flex items-center gap-4 text-2xl font-light tracking-wide">
                            {product.originalPrice && (
                                <span className="text-neutral-500 line-through text-xl">{product.originalPrice}</span>
                            )}
                            <span className={product.originalPrice ? "text-red-400 font-medium" : "text-neutral-400"}>
                                {product.price}
                            </span>
                        </div>
                    </div>

                    <div className="h-[1px] w-full bg-neutral-800"></div>

                    <p className="text-xl text-neutral-300 leading-relaxed font-light max-w-2xl">
                        {product.description}
                    </p>

                    <div className="space-y-6 pt-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-semibold uppercase tracking-widest text-neutral-400">Select Size</span>
                            <button className="text-xs text-neutral-500 underline uppercase tracking-wider hover:text-pureWhite transition-colors">Size Guide</button>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            {sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => {
                                        setSelectedSize(size);
                                        setError(null);
                                    }}
                                    className={`py - 4 md: py - 5 text - sm md: text - base font - semibold uppercase tracking - widest border transition - all duration - 300 ease - out ${selectedSize === size
                                        ? 'border-pureWhite bg-pureWhite text-obsidian'
                                        : 'border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-pureWhite bg-transparent'
                                        } `}
                                    data-cursor="SELECT"
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                        {error && (
                            <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-500 text-sm mt-2 font-medium tracking-wide uppercase"
                            >
                                {error}
                            </motion.p>
                        )}
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="w-full py-5 md:py-6 mt-6 md:mt-8 bg-pureWhite text-obsidian text-sm md:text-base font-black uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors duration-300 flex items-center justify-center gap-3"
                        data-cursor="ADD TO CART"
                    >
                        <span>Add to Cart</span>
                        <span className="text-xs font-mono font-medium tracking-widest">{product.price}</span>
                    </button>

                    <div className="pt-10 flex flex-col space-y-4 text-xs text-neutral-500 uppercase tracking-widest">
                        <p className="flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 block"></span>
                            Free worldwide shipping over $300
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 block"></span>
                            14-day return policy
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Similar Products Section */}
            <div className="max-w-[1400px] w-full mt-40 border-t border-white/10 pt-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="flex justify-between items-end mb-12"
                >
                    <h2 className="font-display text-4xl lg:text-5xl uppercase tracking-tighter text-pureWhite">You May Also Like</h2>
                    <span className="font-mono text-xs text-silver/60 tracking-[0.3em] uppercase hidden md:block">Curated Selection</span>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {similarProducts.map((similarProduct, idx) => (
                        <Link to={`/ product / ${similarProduct.id} `} key={similarProduct.id} className="group cursor-none flex flex-col items-center relative overflow-hidden rounded-sm block">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-10%" }}
                                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                className="w-full"
                            >
                                <div data-cursor="VIEW" className="w-full aspect-[3/4] overflow-hidden bg-[#050505] relative border border-[#141414] group-hover:border-[#333] transition-all duration-700">
                                    <img
                                        src={similarProduct.image}
                                        alt={similarProduct.name}
                                        className="w-full h-full object-cover object-center scale-[1.01] group-hover:scale-[1.05] transition-transform duration-[1.2s] ease-[0.16,1,0.3,1]"
                                    />
                                    <div className="absolute bottom-0 left-0 w-full flex flex-col items-center gap-1 text-center px-2 pt-16 pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[0.16,1,0.3,1] bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                                        <h3 className="font-mono font-light text-[10px] md:text-xs text-pureWhite uppercase tracking-[0.2em]">{similarProduct.name}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            {similarProduct.originalPrice && (
                                                <span className="font-mono font-extralight text-[8px] text-neutral-500 line-through tracking-[0.2em]">{similarProduct.originalPrice}</span>
                                            )}
                                            <span className={`font - mono font - medium text - [9px] tracking - [0.3em] ${similarProduct.originalPrice ? 'text-red-400' : 'text-silver/80'} `}>{similarProduct.price}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};
