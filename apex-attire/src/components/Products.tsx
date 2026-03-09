import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { categoryProducts, storeProducts, type Product } from '../data/products';
import { useCart } from '../context/CartContext';

export function Products() {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [activeIndex, setActiveIndex] = useState(0);
    const [quickShopProduct, setQuickShopProduct] = useState<Product | null>(null);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [showToast, setShowToast] = useState(false);
    const sizes = ['S', 'M', 'L', 'XL'];

    const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent navigating to product page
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

    // Auto-advance infinitely for buttery smooth loop
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => prev + 1);
        }, 3000); // 3-second intervals
        return () => clearInterval(timer);
    }, []);

    const collectionRef = useRef<HTMLDivElement>(null);

    // Auto-scroll mobile slider refs & state
    const mobileSliderRef = useRef<HTMLDivElement>(null);
    const [isSliderPaused, setIsSliderPaused] = useState(false);

    // Mobile Slider Auto-Scroll Effect
    useEffect(() => {
        const slider = mobileSliderRef.current;
        if (!slider || isSliderPaused) return;

        const scrollInterval = setInterval(() => {
            const maxScrollLeft = slider.scrollWidth - slider.clientWidth;
            // Loop back to start if at the end, else scroll by one client width (slide)
            if (slider.scrollLeft >= maxScrollLeft - 10) {
                slider.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                slider.scrollBy({ left: slider.clientWidth, behavior: 'smooth' });
            }
        }, 3500);

        return () => clearInterval(scrollInterval);
    }, [isSliderPaused]);

    const productsRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: productsScroll } = useScroll({
        target: productsRef,
        offset: ["start end", "end start"]
    });
    const smoothProducts = useSpring(productsScroll, { stiffness: 60, damping: 20, restDelta: 0.001 });
    // Make alternate columns move at varying speeds for deep parallax heavy feel
    const productsYEven = useTransform(smoothProducts, [0, 1], [50, -50]);
    const productsYOdd = useTransform(smoothProducts, [0, 1], [150, -150]);

    // Chunk products for mobile 2x2 grid slider
    const storeProductChunks: Product[][] = [];
    for (let i = 0; i < storeProducts.length; i += 4) {
        storeProductChunks.push(storeProducts.slice(i, i + 4));
    }

    return (
        <section className="bg-black w-full flex flex-col items-center overflow-x-hidden relative z-20">

            {/* SECTION 1: THE COLLECTION (PREMIUM 5-ITEM COVERFLOW) */}
            <div className="w-full flex justify-center mb-16 mt-20 pt-24">
                <motion.h2
                    initial={{ y: 50, opacity: 0, scale: 0.95 }}
                    whileInView={{ y: 0, opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-4xl sm:text-5xl md:text-[8vw] text-pureWhite uppercase tracking-tighter leading-none text-center px-4"
                >
                    THE COLLECTION
                </motion.h2>
            </div>

            <div ref={collectionRef} className="w-full mx-auto flex flex-col gap-16 pb-12 overflow-hidden">
                <div className="relative w-full flex flex-col items-center justify-center min-h-[60vh] md:min-h-[80vh] px-4 md:px-0">

                    {/* The 5-Item Static Layout Container */}
                    <div className="relative w-full max-w-full mx-auto h-[500px] md:h-[700px] flex items-center justify-center">

                        {categoryProducts.map((cat, i) => {
                            // Current Active math wrapping around infinite increments
                            const length = categoryProducts.length;
                            const centerIdx = ((activeIndex % length) + length) % length;

                            // Distance from center (-2, -1, 0, 1, 2)
                            let offset = (i - centerIdx + length) % length;
                            if (offset > 2) offset -= length;

                            // Map offset to the exact strict static CSS slots previously approved
                            let leftPos = '50%';
                            let scale = 1;
                            let zIndex = 50;
                            let opacity = 1;
                            let brightness = 1;

                            if (offset === 0) {
                                // Center
                                leftPos = '50%';
                                scale = 1;
                                zIndex = 50;
                                opacity = 1;
                                brightness = 1;
                            } else if (offset === 1) {
                                // Right 1
                                leftPos = '70%'; // Corresponding to our left-[70%]
                                scale = 0.75;
                                zIndex = 40;
                                opacity = 0.3;
                                brightness = 0.5;
                            } else if (offset === 2) {
                                // Right 2
                                leftPos = '85%'; // Corresponding to our left-[85%]
                                scale = 0.5;
                                zIndex = 30;
                                opacity = 0.2;
                                brightness = 0.3;
                            } else if (offset === -1) {
                                // Left 1
                                leftPos = '30%'; // Corresponding to our left-[30%]
                                scale = 0.75;
                                zIndex = 40;
                                opacity = 0.3;
                                brightness = 0.5;
                            } else if (offset === -2) {
                                // Left 2
                                leftPos = '15%'; // Corresponding to our left-[15%]
                                scale = 0.5;
                                zIndex = 30;
                                opacity = 0.2;
                                brightness = 0.3;
                            }

                            return (
                                <motion.div
                                    key={cat.id}
                                    initial={false}
                                    animate={{
                                        left: leftPos,
                                        scale: scale,
                                        opacity: opacity,
                                        filter: `brightness(${brightness})`,
                                        zIndex: zIndex
                                    }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 90,
                                        damping: 25,
                                        mass: 1.2
                                    }}
                                    onClick={() => {
                                        if (offset === 0) {
                                            navigate('/product/' + cat.id);
                                        } else {
                                            setActiveIndex(activeIndex + offset);
                                        }
                                    }}
                                    // Base layout classes: always use absolute top-1/2 -translate-y-1/2 -translate-x-1/2
                                    // Only left, scale, opacity, filter, and z-index are handed by Framer Motion's absolute coordinate driver above.
                                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] md:w-full max-w-[280px] lg:max-w-[450px] aspect-[4/5] rounded-xl overflow-hidden border border-white/5 cursor-pointer origin-center shadow-2xl ${offset === 0 ? 'shadow-[0_0_80px_rgba(0,0,0,0.8)] pointer-events-auto' : 'pointer-events-auto'} group`}
                                >
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className={`w-full h-full object-cover object-center pointer-events-none transition-transform duration-[1.5s] ease-[0.16,1,0.3,1] ${offset === 0 ? 'scale-[1.01] group-hover:scale-[1.05]' : 'group-hover:scale-[1.02]'}`}
                                    />

                                    {/* Subtle dark gradient for text legibility */}
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                                    {/* Centered Category Name Reveal (Only fully visible if active) */}
                                    <div className={`absolute inset-0 z-30 flex flex-col items-center justify-center transition-all duration-700 pointer-events-none gap-4 ${offset === 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                                        <h3 className="font-display text-3xl md:text-5xl text-pureWhite uppercase tracking-widest drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] text-center px-4">
                                            {cat.name}
                                        </h3>
                                        <div className="h-[1px] w-16 md:w-24 bg-white/50 drop-shadow-md" />
                                    </div>
                                </motion.div>
                            );
                        })}

                    </div>
                </div>
            </div>

            {/* SECTION 2: THE PRODUCTS STORE (HIGH-END EDITORIAL GRID) */}
            {/* Restored moderate mt-24 (6rem) spacing before products to breathe after full-screen slider */}
            <div ref={productsRef} className="max-w-[1500px] w-full mx-auto mt-24 px-4 md:px-0">

                {/* Minimalist Header for Store Grid */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="flex w-full mb-6 px-4"
                >
                    <span className="font-mono text-[10px] md:text-xs text-silver/40 tracking-[0.4em] uppercase">
                        EXPLORE ➔
                    </span>
                </motion.div>

                {/* MOBILE ONLY: 2x2 Grid Snapping Slider with Auto-Scroll */}
                <div
                    ref={mobileSliderRef}
                    onTouchStart={() => setIsSliderPaused(true)}
                    onTouchEnd={() => setIsSliderPaused(false)}
                    onMouseEnter={() => setIsSliderPaused(true)}
                    onMouseLeave={() => setIsSliderPaused(false)}
                    className="md:hidden flex overflow-x-auto snap-x snap-mandatory flex-nowrap gap-6 pb-4 no-scrollbar scroll-smooth"
                >
                    {storeProductChunks.map((chunk, chunkIdx) => (
                        <div key={chunkIdx} className="w-full min-w-full grid grid-cols-2 grid-rows-2 gap-2 snap-center flex-shrink-0">
                            {chunk.map((product, idx) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ y: 50, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true, margin: "-10%" }}
                                    transition={{
                                        duration: 0.8,
                                        ease: [0.16, 1, 0.3, 1],
                                        delay: idx * 0.1
                                    }}
                                    onClick={() => navigate('/product/' + product.id)}
                                    className="group flex flex-col items-center relative overflow-hidden rounded-sm w-full"
                                >
                                    <div data-cursor="SHOP" className="w-full aspect-[3/4] overflow-hidden bg-[#050505] relative border border-[#141414] group-hover:border-[#333] transition-all duration-[1s] ease-[0.16,1,0.3,1]">
                                        <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[80%] h-[20%] bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.04)_0%,_rgba(0,0,0,0)_70%)] blur-md z-0 pointer-events-none" />
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover object-center scale-[1.01] group-hover:scale-[1.05] transition-transform duration-[1.2s] ease-[0.16,1,0.3,1] pointer-events-auto relative z-10"
                                        />
                                        <div className="absolute bottom-0 left-0 w-full flex flex-col items-center gap-1 text-center px-2 pt-16 pb-6 opacity-100 z-20 pointer-events-none bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                                            <h3 className="font-mono font-light text-[10px] text-pureWhite uppercase tracking-[0.2em] drop-shadow-md line-clamp-1">
                                                {product.name}
                                            </h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                {product.originalPrice && (
                                                    <span className="font-mono font-extralight text-[8px] text-neutral-500 line-through tracking-[0.2em]">{product.originalPrice}</span>
                                                )}
                                                <span className={`font-mono font-medium text-[9px] tracking-[0.3em] ${product.originalPrice ? 'text-red-400' : 'text-silver/80'}`}>{product.price}</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={(e) => handleQuickAdd(product as Product, e)}
                                            data-cursor="QUICK SHOP"
                                            className="absolute bottom-2 right-2 z-30 w-8 h-8 bg-black/60 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center transition-all duration-300 active:bg-white active:text-black"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                            </svg>
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* DESKTOP ONLY: Original 4-col Grid */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-2 mb-0 pb-8 overflow-visible">
                    {storeProducts.map((product, idx) => {
                        const isOddCol = idx % 2 !== 0; // staggering alternating columns
                        return (
                            <motion.div
                                key={product.id}
                                style={{ y: isOddCol ? productsYOdd : productsYEven }}
                                initial={{ y: 150, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true, margin: "-10%" }}
                                transition={{
                                    duration: 1.4,
                                    ease: [0.16, 1, 0.3, 1],
                                    delay: (idx % 4) * 0.15 + 0.2 // Cascade reveal from left to right
                                }}
                                onClick={() => navigate('/product/' + product.id)}
                                className="group flex flex-col items-center relative overflow-hidden rounded-sm w-auto flex-shrink snap-align-none"
                            >
                                {/* Store Grid image: Tall portrait aspect, border added, 100% bright, cinematic hover scale and subtle glow */}
                                <div data-cursor="SHOP" className="w-full aspect-[3/4] overflow-hidden bg-[#050505] relative border border-[#141414] group-hover:border-[#333] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.06)] transition-all duration-[1s] ease-[0.16,1,0.3,1]">

                                    {/* Grounding Effect: Dark glass table reflection / studio floor */}
                                    <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[80%] h-[20%] bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.04)_0%,_rgba(0,0,0,0)_70%)] blur-md z-0 pointer-events-none" />

                                    {/* Ensure image is strictly cover to prevent squishing */}
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover object-center scale-[1.01] group-hover:scale-[1.05] transition-transform duration-[1.2s] ease-[0.16,1,0.3,1] pointer-events-auto relative z-10"
                                    />

                                    {/* Optional: Add a very faint dark gradient on hover just to pop the text more, but purely transparent by default */}
                                    <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors duration-500 z-10 pointer-events-none" />

                                    {/* Ultra-Minimalist Text Reveal Overlay (Inside the image box) */}
                                    <div className="absolute bottom-0 left-0 w-full flex flex-col items-center gap-1 text-center px-2 pt-16 pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[0.16,1,0.3,1] z-20 pointer-events-none bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                                        <h3 className="font-mono font-light text-[10px] md:text-xs text-pureWhite uppercase tracking-[0.2em] drop-shadow-md">
                                            {product.name}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            {product.originalPrice && (
                                                <span className="font-mono font-extralight text-[8px] text-neutral-500 line-through tracking-[0.2em]">{product.originalPrice}</span>
                                            )}
                                            <span className={`font-mono font-medium text-[9px] tracking-[0.3em] ${product.originalPrice ? 'text-red-400' : 'text-silver/80'}`}>{product.price}</span>
                                        </div>
                                    </div>

                                    {/* Quick Shop Icon (Hover Only) */}
                                    <button
                                        onClick={(e) => handleQuickAdd(product as Product, e)}
                                        data-cursor="QUICK SHOP"
                                        className="absolute bottom-4 right-4 z-30 w-10 h-10 bg-black/60 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-black hover:scale-110 cursor-none"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                        </svg>
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Quick View Modal */}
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

        </section >
    );
}
