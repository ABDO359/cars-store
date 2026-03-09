import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
    const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQuantity } = useCart();

    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto'; // Or 'unset' based on your layout
        }

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isCartOpen]);

    // Helper to safely parse price string to number ("250 DH" -> 250)
    const parsePrice = (priceString: string) => {
        const numeric = parseInt(priceString.replace(/[^0-9]/g, ''), 10);
        return isNaN(numeric) ? 0 : numeric;
    };

    const cartSubtotal = cartItems.reduce((sum, item) => sum + (parsePrice(item.price) * item.quantity), 0);
    const amountForFreeShipping = 400 - cartSubtotal;

    const handleCheckoutClick = () => {
        if (cartItems.length === 0) return;

        // Construct WhatsApp Message from all items
        const phoneNumber = '+1234567890';
        let orderDetails = 'Hello, I would like to place an order from KHAYALUX:\n\n';

        cartItems.forEach(item => {
            orderDetails += `- ${item.name} | Size: ${item.size} | Qty: ${item.quantity} | ${item.price}\n`;
        });

        orderDetails += `\nTotal Estimated: ${cartSubtotal} DH`;

        const encodedMessage = encodeURIComponent(orderDetails);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm cursor-none"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed top-0 right-0 h-full w-full sm:w-[500px] z-[101] bg-obsidian border-l border-white/10 flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 md:p-8 border-b border-white/5">
                            <h2 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tighter text-pureWhite pb-1">Your Cart</h2>
                            <button
                                onClick={toggleCart}
                                data-cursor="CLOSE"
                                className="text-silver/60 hover:text-pureWhite transition-colors uppercase text-[10px] md:text-xs font-mono tracking-widest cursor-pointer p-2 hover:bg-white/5 rounded-sm"
                            >
                                CLOSE ✕
                            </button>
                        </div>

                        {/* Free Shipping Banner */}
                        {cartItems.length > 0 && (
                            <div className="bg-neutral-900 border-b border-white/5 py-3 px-8 text-center">
                                <p className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-silver/80">
                                    {amountForFreeShipping > 0 ? (
                                        <>Add <span className="text-pureWhite font-bold">{amountForFreeShipping} DH</span> more for FREE Delivery!</>
                                    ) : (
                                        <span className="text-green-400 font-bold">Congratulations! You unlocked FREE Delivery!</span>
                                    )}
                                </p>
                            </div>
                        )}

                        {/* Cart Items Area */}
                        <div className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-8 flex flex-col gap-4 md:gap-6">
                            {cartItems.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center opacity-50 space-y-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-16 h-16 text-silver">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                    </svg>
                                    <p className="font-mono text-xs uppercase tracking-widest">Your cart is empty.</p>
                                </div>
                            ) : (
                                cartItems.map((item) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        key={item.cartItemId}
                                        className="flex gap-4 md:gap-6 border-b border-white/5 pb-4 md:pb-6"
                                    >
                                        <div className="w-20 h-28 md:w-24 md:h-32 flex-shrink-0 bg-neutral-900 overflow-hidden">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
                                            <div>
                                                <h3 className="font-mono text-sm tracking-widest text-pureWhite uppercase mb-1">{item.name}</h3>
                                                <p className="font-mono text-xs text-silver/60 tracking-wider">SIZE: {item.size}</p>

                                                <div className="flex items-center gap-3 mt-3">
                                                    <button
                                                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                                                        data-cursor="MINUS"
                                                        className="w-8 h-8 flex items-center justify-center font-mono text-lg bg-zinc-800 text-pureWhite hover:bg-zinc-700 hover:scale-110 transition-all rounded-sm cursor-none"
                                                    >-</button>
                                                    <span className="font-mono text-sm text-pureWhite w-4 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                                                        data-cursor="PLUS"
                                                        className="w-8 h-8 flex items-center justify-center font-mono text-lg bg-zinc-800 text-pureWhite hover:bg-zinc-700 hover:scale-110 transition-all rounded-sm cursor-none"
                                                    >+</button>
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span className="font-mono text-sm tracking-widest text-pureWhite">{parsePrice(item.price) * item.quantity} DH</span>
                                                <button
                                                    onClick={() => removeFromCart(item.cartItemId)}
                                                    data-cursor="REMOVE"
                                                    className="font-mono text-[10px] bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white uppercase tracking-widest px-3 py-2 rounded-sm transition-all cursor-none"
                                                >
                                                    REMOVE
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer Checkout */}
                        {cartItems.length > 0 && (
                            <div className="p-6 md:p-8 border-t border-white/10 bg-black/40 backdrop-blur-md">
                                <div className="flex justify-between items-center mb-4 md:mb-6 font-mono text-sm uppercase tracking-widest">
                                    <span className="text-silver/80">Subtotal</span>
                                    <span className="text-pureWhite">
                                        {cartSubtotal} DH
                                    </span>
                                </div>
                                <button
                                    onClick={handleCheckoutClick}
                                    data-cursor="CHECKOUT"
                                    className="w-full py-5 bg-pureWhite text-obsidian text-sm font-black uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] cursor-pointer"
                                >
                                    CHECKOUT VIA WHATSAPP
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
