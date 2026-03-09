import { motion } from 'framer-motion';

export function Footer() {
    return (
        <footer className="relative w-full bg-[#000000] border-t border-white/5 pt-16 md:pt-24 pb-12 px-6 md:px-12 lg:px-24 z-20 overflow-hidden">
            {/* Top Vignette for seamless blend */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16 md:gap-8">

                {/* Brand / Logo Area */}
                <div className="flex flex-col items-start w-full md:w-1/3">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-pureWhite uppercase tracking-widest leading-none mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                    >
                        KHAYALUX
                    </motion.h2>
                    <p className="font-sans font-light text-silver text-xs md:text-sm tracking-wide opacity-70 max-w-xs leading-relaxed">
                        Luxury streetwear redefined. Crafted from premium materials for those who demand excellence in every thread.
                    </p>
                </div>

                {/* Footer Links Grid */}
                <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-12 md:gap-8 pt-4 md:pt-0">

                    {/* Column 1: Contact */}
                    <div className="flex flex-col items-start">
                        <h4 className="font-mono text-[9px] text-silver/40 tracking-[0.3em] uppercase mb-6 drop-shadow-sm">Contact</h4>
                        <a href="mailto:contact@khayalux.com" className="group font-sans font-light text-[13px] md:text-sm text-silver/80 hover:text-pureWhite transition-colors duration-500 mb-3 flex items-center gap-2 cursor-none" data-cursor="VIEW">
                            <span className="group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-500">contact@khayalux.com</span>
                        </a>
                    </div>

                    {/* Column 2: Socials */}
                    <div className="flex flex-col items-start">
                        <h4 className="font-mono text-[9px] text-silver/40 tracking-[0.3em] uppercase mb-6 drop-shadow-sm">Socials</h4>
                        {['Instagram', 'TikTok', 'X / Twitter'].map((social) => (
                            <a key={social} href="#" className="group font-sans font-light text-[13px] md:text-sm text-silver/80 hover:text-pureWhite transition-colors duration-500 mb-3 block cursor-none" data-cursor="VIEW">
                                <span className="relative">
                                    <span className="group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-500">{social}</span>
                                    <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white/50 group-hover:w-full transition-all duration-500 ease-out" />
                                </span>
                            </a>
                        ))}
                    </div>

                    {/* Column 3: Information */}
                    <div className="flex flex-col items-start">
                        <h4 className="font-mono text-[9px] text-silver/40 tracking-[0.3em] uppercase mb-6 drop-shadow-sm">Information</h4>
                        {['Shipping Policy', 'Terms of Service', 'FAQs'].map((info) => (
                            <a key={info} href="#" className="group font-sans font-light text-[13px] md:text-sm text-silver/80 hover:text-pureWhite transition-colors duration-500 mb-3 block cursor-none" data-cursor="VIEW">
                                <span className="relative">
                                    <span className="group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-500">{info}</span>
                                    <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white/50 group-hover:w-full transition-all duration-500 ease-out" />
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="relative z-10 max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
                <p className="font-mono text-[8px] md:text-[9px] text-silver/50 tracking-[0.3em] uppercase">
                    © {new Date().getFullYear()} KHAYALUX. All Rights Reserved.
                </p>
                <div className="flex items-center gap-6">
                    <span className="font-mono text-[7px] md:text-[8px] text-silver/30 tracking-[0.4em] uppercase">Premium Quality</span>
                    <span className="font-mono text-[7px] md:text-[8px] text-silver/30 tracking-[0.4em] uppercase">Global Delivery</span>
                </div>
            </div>
        </footer>
    );
}
