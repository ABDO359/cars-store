import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

export function Reviews() {
    const containerRef = useRef<HTMLElement>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [hasRevealed, setHasRevealed] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "center center"]
    });

    // Smooth 0 to 1 opacity fade for the video as section enters
    const videoOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const reviews = [
        {
            id: 1,
            name: "JONATHAN M.",
            text: "The heavy cotton feels indestructible. Perfect fit and the print details are insane."
        },
        {
            id: 2,
            name: "SARAH L.",
            text: "Fabric quality is unmatched. The hoodie fits exactly like luxury streetwear should."
        },
        {
            id: 3,
            name: "MARCUS T.",
            text: "Unbelievable density to the material. I own pieces double the price that don't feel this premium."
        }
    ];

    // strictly auto-advance the slider every 4 seconds, but ONLY after text has revealed
    useEffect(() => {
        if (!hasRevealed) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => {
                if (prev === reviews.length - 1) return 0;
                return prev + 1;
            });
        }, 4000);

        return () => clearInterval(timer);
    }, [reviews.length, hasRevealed]);

    return (
        <section
            ref={containerRef}
            className="relative w-full min-h-[100dvh] bg-black flex flex-col items-center justify-center overflow-hidden z-10"
        >
            {/* Continuous Organic Waving Fabric Video Background */}
            <motion.div
                className="absolute inset-0 w-full h-full z-0"
                style={{ opacity: videoOpacity }}
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover origin-center"
                    src="/cloth-loop.mp4"
                />
            </motion.div>

            {/* Dark aesthetic gradients to blend with previous sections and keep text hyper-legible */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black/80 pointer-events-none z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)] pointer-events-none z-10" />

            {/* Flowing Testimonial Content floating over the fabric - slightly lowered for balance */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.5, delay: 1 }}
                onViewportEnter={() => {
                    // Start the slider auto-play only after the delay
                    setTimeout(() => setHasRevealed(true), 1000);
                }}
                className="relative z-20 w-full max-w-5xl mx-auto px-4 pt-32 pb-16 flex flex-col items-center justify-center min-h-[60vh]"
            >

                <div className="flex flex-col items-center mb-16">
                    <span className="font-mono text-[10px] md:text-xs text-silver/50 tracking-[0.5em] uppercase mb-4 drop-shadow-md">
                        THE FABRIC OF CULTURE
                    </span>
                    <div className="w-12 h-[1px] bg-white/30" />
                </div>

                {/* Horizontal Carousel Area */}
                <div
                    className="relative w-full h-[250px] md:h-[300px] flex items-center justify-center"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-16"
                        >
                            {/* Refined Sans-Serif/Geometric Editorial Quote */}
                            <p className="font-sans font-light text-pureWhite text-[clamp(1.2rem,2.5vw,2rem)] md:text-[clamp(1.5rem,3vw,2.5rem)] leading-snug tracking-wide mb-10 md:mb-12 drop-shadow-2xl opacity-90 transition-opacity duration-700 max-w-4xl mx-auto">
                                "{reviews[currentIndex].text}"
                            </p>

                            {/* Minimalist Author Block */}
                            <div className="flex items-center justify-center gap-4 opacity-80">
                                <div className="w-8 h-[1px] bg-white/40" />
                                <h4 className="font-mono font-medium text-silver text-[10px] md:text-xs tracking-[0.4em] uppercase drop-shadow-md whitespace-nowrap">
                                    {reviews[currentIndex].name}
                                </h4>
                                <div className="w-8 h-[1px] bg-white/40" />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>
        </section>
    );
}
