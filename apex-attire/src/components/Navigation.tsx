import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export function Navigation() {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    // Close mobile menu on route change
    const [prevPath, setPrevPath] = useState(location.pathname);
    if (location.pathname !== prevPath) {
        setPrevPath(location.pathname);
        setIsMenuOpen(false);
    }
    const { toggleCart, cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        setIsMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out px-4 md:px-6 py-3 md:py-4 flex items-center justify-between ${scrolled ? 'bg-black/30 backdrop-blur-xl border-b border-white/10 py-3 md:py-4 shadow-lg shadow-black/20' : 'bg-transparent py-4 md:py-8'
                }`}
        >
            {/* --- MOBILE LAYOUT (< 768px) --- */}
            <div className="md:hidden flex items-center justify-between w-full relative">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="text-pureWhite hover:text-ignition transition-colors p-1"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                </div>

                {/* Centered Logo */}
                <Link
                    to="/"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="absolute left-1/2 -translate-x-1/2 font-display text-xl sm:text-2xl font-black tracking-tighter uppercase text-pureWhite"
                >
                    KHAYALUX
                </Link>

                <button
                    onClick={toggleCart}
                    className="flex items-center gap-2 font-mono text-xs text-pureWhite uppercase border border-white/20 p-1.5 rounded-full"
                >
                    <div className="relative">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>
                        {cartCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-ignition text-pureWhite text-[8px] font-bold w-3.5 h-3.5 flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </div>
                </button>
            </div>

            {/* --- DESKTOP LAYOUT (>= 768px) --- */}
            <div className="hidden md:flex flex-1 items-center justify-between w-full">
                <div className="flex-1">
                    <Link
                        to="/"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="font-display text-2xl font-black tracking-tighter uppercase group flex items-baseline hover:scale-105 transition-transform text-pureWhite"
                    >
                        KHAYALUX
                    </Link>
                </div>

                <div className="flex-1 flex justify-center gap-8 items-center">
                    <Link
                        to="/products"
                        className="font-mono text-sm uppercase tracking-widest text-silver/70 hover:text-pureWhite relative group transition-colors px-2 py-1"
                    >
                        PRODUCTS
                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-ignition transition-all duration-300 group-hover:w-full rounded-full"></span>
                    </Link>
                    {['reviews', 'about'].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item)}
                            className="font-mono text-sm uppercase tracking-widest text-silver/70 hover:text-pureWhite relative group transition-colors px-2 py-1 cursor-none"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-ignition transition-all duration-300 group-hover:w-full rounded-full"></span>
                        </button>
                    ))}
                </div>

                <div className="flex-1 flex justify-end">
                    <button
                        onClick={toggleCart}
                        data-cursor="CART"
                        className="flex items-center gap-2 font-mono text-sm text-pureWhite uppercase tracking-widest border border-white/10 hover:border-ignition hover:bg-ignition/10 hover:text-ignition hover:shadow-[0_0_15px_rgba(255,62,0,0.4)] px-6 py-2 rounded-full transition-all duration-300 group cursor-none"
                    >
                        <div className="relative">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:scale-110 transition-transform">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                            </svg>
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-ignition text-pureWhite text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </div>
                        <span>Cart</span>
                    </button>
                </div>
            </div>

            {/* --- FULL SCREEN MOBILE MENU OVERLAY --- */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: '-100%' }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: '-100%' }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center pt-24 pb-12 px-6"
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setIsMenuOpen(false)}
                            className="absolute top-6 right-6 text-pureWhite p-2 border border-white/20 rounded-full"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="flex flex-col items-center gap-10 text-center w-full max-w-sm mx-auto">
                            <Link to="/products" className="font-display text-4xl text-pureWhite uppercase tracking-widest hover:text-ignition transition-colors">
                                PRODUCTS
                            </Link>
                            <button onClick={() => scrollToSection('reviews')} className="font-display text-4xl text-pureWhite uppercase tracking-widest hover:text-ignition transition-colors">
                                REVIEWS
                            </button>
                            <button onClick={() => scrollToSection('about')} className="font-display text-4xl text-pureWhite uppercase tracking-widest hover:text-ignition transition-colors">
                                ABOUT
                            </button>
                        </div>

                        <div className="mt-auto pt-10 border-t border-white/10 w-full text-center">
                            <span className="font-mono text-[10px] text-silver/40 tracking-[0.4em] uppercase">KHAYALUX ENGINE</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </nav>
    );
}
