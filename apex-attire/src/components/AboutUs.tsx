import { motion } from 'framer-motion';

export function AboutUs() {
    return (
        <section
            // Zero Gap: standard natural flex flow taking full screen height and width
            className="relative w-full min-h-[100dvh] overflow-hidden bg-black z-10 flex flex-col items-center justify-center p-0 m-0"
        >
            {/* Cinematic Background Image (Static & Brighter) */}
            <div className="absolute top-0 left-0 w-full h-full">
                {/* Marrakech1.jpeg features the cinematic headlights ON look, exposure increased */}
                <img
                    src="/Marrakech1.jpeg"
                    alt="KHAYALUX Marrakech Cinematic"
                    className="w-full h-full object-cover filter brightness-110 contrast-105"
                />
            </div>

            {/* Dark aesthetic overlay significantly reduced for extreme brightness & pop */}
            <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-20" />
            {/* Added subtle vignette specifically at corners, leaving center/headlights bright */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.5)_100%)] pointer-events-none z-20" />

            {/* Floating Text Container (Fully Static & Highly Legible) */}
            <div className="relative z-30 flex flex-col items-center justify-center px-4 text-center max-w-5xl mx-auto w-full pt-16 mt-12 md:mt-24">

                {/* Micro-interaction Line */}
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="w-24 h-[1px] bg-white/60 mb-8 origin-center"
                />

                {/* First: The Massive Typography */}
                <motion.h2
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="font-display font-black text-4xl sm:text-5xl md:text-8xl lg:text-[7rem] tracking-tighter uppercase leading-[0.85] text-pureWhite m-0 p-0 mb-6 md:mb-8 drop-shadow-2xl"
                >
                    FROM MARRAKECH<br />
                    <span className="text-pureWhite block mt-2">TO THE WORLD</span>
                </motion.h2>

                {/* Second: The Brand Story */}
                <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
                    className="font-sans font-medium text-pureWhite text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed max-w-[90%] md:max-w-2xl mx-auto mb-10 md:mb-16 tracking-wide drop-shadow-xl p-4 bg-black/10 rounded-sm backdrop-blur-[2px]"
                >
                    Welcome to KHAYALUX. We merge the passion for automotive excellence with luxury streetwear.
                    Crafted from premium heavy cotton and featuring highly detailed car prints, every piece is designed
                    for those who drive the culture forward.
                </motion.p>

                {/* Third: Premium Heavy Cotton Sub-text */}
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.4 }}
                    className="font-sans font-bold text-[#00C3FF] text-[11px] md:text-xs tracking-[0.3em] uppercase drop-shadow-[0_0_12px_rgba(0,195,255,0.6)] mb-12"
                >
                    Premium Heavy Cotton
                </motion.p>

                {/* Fourth: Final Call to Action */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.8 }}
                >
                    <a href="#store" data-cursor="ENTER" className="group flex items-center gap-3 text-silver/80 hover:text-pureWhite transition-colors duration-700 cursor-none">
                        <span className="font-sans font-light text-[11px] md:text-xs tracking-[0.6em] uppercase drop-shadow-md">
                            Explore
                        </span>
                        <span className="font-mono font-light text-[11px] md:text-xs group-hover:translate-x-3 transition-transform duration-[0.8s] ease-[0.16,1,0.3,1] group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]">
                            -&gt;
                        </span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
