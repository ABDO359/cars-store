import { useScroll, motion, useTransform } from 'framer-motion';
import { useImageSequence } from '../hooks/useImageSequence';
import { useRef } from 'react';

export function HeroSequence() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const { canvasRef, imagesLoaded } = useImageSequence({
        sequencePath: '/sequences/hero-entry/',
        frameCount: 120, // 8s at 15fps
        scrollRange: [0, 1], // Full section scroll
        progress: scrollYProgress
    });

    const textY = useTransform(scrollYProgress, [0, 0.5], [50, 0]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);

    return (
        <motion.section
            ref={containerRef}
            className="relative h-[200vh] w-full bg-obsidian m-0 p-0"
        >
            <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center m-0 p-0">
                {/* The Generative Canvas or Image Sequence */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-cover z-0 m-0 p-0"
                />

                {/* Overlay Content */}
                <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none w-full h-full px-4 md:px-6">
                    <motion.div
                        style={{ y: textY, opacity: textOpacity }}
                        className="text-center"
                    >
                        <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-8xl tracking-tighter text-pureWhite mb-4 drop-shadow-2xl">
                            APEX ATTIRE
                        </h1>
                        <p className="font-sans font-light text-silver text-base sm:text-lg md:text-2xl max-w-[90%] md:max-w-2xl mx-auto tracking-wide">
                            The intersection of high-performance automotive engineering and elite streetwear.
                        </p>
                    </motion.div>
                </div>

                {/* Loading State Overlay */}
                {!imagesLoaded && (
                    <div className="absolute inset-0 bg-obsidian flex items-center justify-center z-20">
                        <p className="text-silver font-mono animate-pulse">Initializing Engine...</p>
                    </div>
                )}
            </div>
        </motion.section>
    );
}
