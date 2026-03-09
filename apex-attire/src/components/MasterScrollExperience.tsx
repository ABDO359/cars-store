import { useScroll, motion, useTransform } from 'framer-motion';
import { useImageSequence } from '../hooks/useImageSequence';
import { useRef } from 'react';

export function MasterScrollExperience() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Sequence 1: Hero Camera Push (Active from 0 to 0.5)
    const { canvasRef: heroCanvasRef, imagesLoaded: heroLoaded } = useImageSequence({
        sequencePath: '/sequences/hero-entry/',
        frameCount: 120, // 8s at 15fps
        scrollRange: [0, 0.5], // Sequence 1 ends halfway through the scroll
        progress: scrollYProgress
    });

    // Sequence 2: Car Morph to T-Shirt (Active from 0.5 to 1.0)
    const { canvasRef: morphCanvasRef, imagesLoaded: morphLoaded } = useImageSequence({
        sequencePath: '/sequences/car-morph/',
        frameCount: 120, // 120 frames
        scrollRange: [0.5, 1], // Sequence 2 starts exactly when Sequence 1 ends
        progress: scrollYProgress
    });

    // Crossfade Logic
    // Hero fades out quickly exactly between 0.45 and 0.5
    const heroOpacity = useTransform(scrollYProgress, [0, 0.45, 0.5], [1, 1, 0]);

    // Morph fades in quickly exactly between 0.45 and 0.5
    const morphOpacity = useTransform(scrollYProgress, [0.45, 0.5, 1], [0, 1, 1]);

    // Hero Text Transforms (scales with Sequence 1)
    const textY = useTransform(scrollYProgress, [0, 0.25], [50, 0]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3, 0.5], [0, 1, 1, 0]);

    return (
        <motion.section
            ref={containerRef}
            className="relative h-[300vh] w-full bg-obsidian m-0 p-0"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center m-0 p-0">

                {/* SEQUENCE 1: Hero Camera Push */}
                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="absolute inset-0 w-full h-full z-10 m-0 p-0 pointer-events-none"
                >
                    <canvas
                        ref={heroCanvasRef}
                        className="absolute inset-0 w-full h-full object-cover m-0 p-0"
                    />

                    {/* Overlay Text only present during Hero sequence */}
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none w-full h-full px-6">
                        <motion.div
                            style={{ y: textY, opacity: textOpacity }}
                            className="text-center"
                        >
                            <h1 className="font-display font-bold text-6xl md:text-8xl tracking-tighter text-pureWhite mb-4 drop-shadow-2xl">
                                KHAYALUX
                            </h1>
                            <p className="font-sans font-light text-silver text-lg md:text-2xl max-w-2xl mx-auto tracking-wide">
                                The intersection of high-performance automotive engineering and elite streetwear.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* SEQUENCE 2: The Morph (Car -> T-Shirt) */}
                <motion.div
                    style={{ opacity: morphOpacity }}
                    className="absolute inset-0 w-full h-full z-20 m-0 p-0 pointer-events-none"
                >
                    <img
                        src="/sequences/car-morph/ezgif-frame-001.png"
                        alt="Car Morph Fallback"
                        className="absolute inset-0 w-full h-full object-cover z-0 m-0 p-0"
                    />
                    <canvas
                        ref={morphCanvasRef}
                        className="absolute inset-0 w-full h-full object-cover z-10 m-0 p-0"
                    />
                </motion.div>

                {/* Loading State Overlay */}
                {(!heroLoaded || !morphLoaded) && (
                    <div className="absolute inset-0 bg-obsidian flex items-center justify-center z-50">
                        <p className="text-silver font-mono animate-pulse">Initializing Engine...</p>
                    </div>
                )}
            </div>
        </motion.section>
    );
}
