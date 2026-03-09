import { useScroll, useMotionValueEvent, useTransform, motion } from 'framer-motion';
import { useEffect, useRef, useState, useCallback } from 'react';

export function HeroCanvas() {
    const containerRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const seq1Ref = useRef<HTMLImageElement[]>([]);
    const seq2Ref = useRef<HTMLImageElement[]>([]);

    const totalFrames = 120 + 120; // Seq 1 (120 frames) + Seq 2 (120 frames)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Text Overlay Animation Logic
    const textY = useTransform(scrollYProgress, [0, 0.5], ["0vh", "-100vh"]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

    const drawImageToCanvas = useCallback((context: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement) => {
        // Force sync CSS resolution to internal resolution to prevent transparent drawing
        if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        const canvasAspect = canvas.width / canvas.height;
        const imgAspect = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        const isMobile = window.innerWidth < 768;

        if (isMobile) {
            // MOBILE: Contain logic (prevents cropping the car sides)
            if (canvasAspect > imgAspect) {
                drawHeight = canvas.height;
                drawWidth = canvas.height * imgAspect;
                offsetX = (canvas.width - drawWidth) / 2;
                offsetY = 0;
            } else {
                drawWidth = canvas.width;
                drawHeight = canvas.width / imgAspect;
                offsetX = 0;
                offsetY = (canvas.height - drawHeight) / 2;
            }
        } else {
            // DESKTOP: Original Cover logic (immersive full screen)
            if (canvasAspect > imgAspect) {
                drawWidth = canvas.width;
                drawHeight = canvas.width / imgAspect;
                offsetX = 0;
                offsetY = (canvas.height - drawHeight) / 2;
            } else {
                drawWidth = canvas.height * imgAspect;
                drawHeight = canvas.height;
                offsetX = (canvas.width - drawWidth) / 2;
                offsetY = 0;
            }
        }

        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }, []);

    useEffect(() => {
        let loadedCount = 0;
        const seq1: HTMLImageElement[] = [];
        const seq2: HTMLImageElement[] = [];

        const registerLoad = () => {
            loadedCount++;
            if (loadedCount === totalFrames) {
                setImagesLoaded(true);
            }
        };

        // Load Seq 1 (120 frames)
        for (let i = 1; i <= 120; i++) {
            const img = new Image();
            const paddedIndex = String(i).padStart(3, '0');
            const srcPath = `/sequence1/ezgif-frame-${paddedIndex}.png`;

            img.onload = () => {
                console.log(`[Seq 1] Loaded successfully: ${srcPath}`);
                registerLoad();
            };
            img.onerror = () => {
                console.error(`[Seq 1] 404 Error - Failed to load: ${srcPath}`);
                registerLoad();
            };

            img.src = srcPath;
            seq1.push(img);
        }

        // Load Seq 2 (120 frames) strictly
        for (let i = 1; i <= 120; i++) {
            const img = new Image();
            const paddedIndex = String(i).padStart(3, '0');
            const srcPath = `/sequence2/ezgif-frame-${paddedIndex}.png`;

            img.onload = () => {
                console.log(`[Seq 2] Loaded successfully: ${srcPath}`);
                registerLoad();
            };
            img.onerror = () => {
                console.error(`[Seq 2] 404 Error - Failed to load: ${srcPath}`);
                registerLoad();
            };

            img.src = srcPath;
            seq2.push(img);
        }

        seq1Ref.current = seq1;
        seq2Ref.current = seq2;

        // Draw first frame ASAP safely via a direct src load on mount
        const initDraw = () => {
            if (!canvasRef.current || totalFrames <= 0) {
                console.error("Canvas ref missing or totalFrames 0");
                return;
            }

            const ctx = canvasRef.current.getContext('2d');
            if (!ctx) {
                console.error("2D Context missing");
                return;
            }

            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;

            const firstImage = new Image();

            // Explicitly define handlers BEFORE assignment
            firstImage.onload = () => {
                console.log("SUCCESS: Canvas drawing initial frame 001");
                drawImageToCanvas(ctx, canvasRef.current!, firstImage);
            };

            firstImage.onerror = () => {
                console.error("FATAL: Initial frame /sequence1/ezgif-frame-001.png failed to load.");
            };

            firstImage.src = `/sequence1/ezgif-frame-001.png`;
        };

        // Call it immediately on mount
        initDraw();
    }, [drawImageToCanvas, totalFrames]);

    // Handle scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!canvasRef.current) return;
        const context = canvasRef.current.getContext('2d');
        if (!context) return;

        let img: HTMLImageElement | undefined = undefined;
        let indexToLog = 0;

        if (latest <= 0.5) {
            // Strict [0, 0.5] -> Seq 1 bounds
            if (seq1Ref.current.length === 0) return;
            // map [0, 0.5] over [0, length-1] evenly
            const progress = latest / 0.5; // normalized 0 to 1
            const safeIndex = Math.min(Math.floor(progress * seq1Ref.current.length), seq1Ref.current.length - 1);
            img = seq1Ref.current[safeIndex];
            indexToLog = safeIndex + 1;
        } else {
            // Strict (0.5, 1.0] -> Seq 2 bounds
            if (seq2Ref.current.length === 0) return;
            // map (0.5, 1.0] over [0, length-1] evenly
            const progress = (latest - 0.5) / 0.5; // normalized 0 to 1
            const safeIndex = Math.min(Math.floor(progress * seq2Ref.current.length), seq2Ref.current.length - 1);
            img = seq2Ref.current[safeIndex];
            indexToLog = safeIndex + 1 + 120; // Offset by sequence 1 length
        }

        if (img && img.complete && img.naturalWidth > 0) {
            console.log("Canvas is drawing frame:", indexToLog);
            drawImageToCanvas(context, canvasRef.current, img);
        }
    });

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;

                const latest = scrollYProgress.get();
                let img: HTMLImageElement | undefined = undefined;

                if (latest <= 0.5) {
                    if (seq1Ref.current.length === 0) return;
                    const progress = latest / 0.5;
                    const safeIndex = Math.min(Math.floor(progress * seq1Ref.current.length), seq1Ref.current.length - 1);
                    img = seq1Ref.current[safeIndex];
                } else {
                    if (seq2Ref.current.length === 0) return;
                    const progress = (latest - 0.5) / 0.5;
                    const safeIndex = Math.min(Math.floor(progress * seq2Ref.current.length), seq2Ref.current.length - 1);
                    img = seq2Ref.current[safeIndex];
                }

                if (img && img.complete && img.naturalWidth > 0) {
                    const ctx = canvasRef.current.getContext('2d');
                    if (ctx) drawImageToCanvas(ctx, canvasRef.current, img);
                }
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [drawImageToCanvas, scrollYProgress, totalFrames]);

    return (
        <section ref={containerRef} className="relative h-[200vh] w-full bg-black m-0 p-0 flex flex-col items-center">
            <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex items-center justify-center">
                <motion.canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-[100dvh] object-cover z-0 m-0 p-0 origin-center"
                />

                <motion.div
                    style={{ y: textY, opacity: textOpacity }}
                    className="absolute md:top-auto md:left-auto md:translate-x-0 md:translate-y-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center pointer-events-none text-center px-4 w-full md:w-auto"
                >
                    <h1 className="font-display text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter text-pureWhite uppercase mb-2 md:mb-4 drop-shadow-2xl">
                        KHAYALUX
                    </h1>
                    <p className="font-mono text-[11px] sm:text-sm md:text-base tracking-widest text-silver uppercase drop-shadow-lg max-w-[90%] md:max-w-full mx-auto">
                        Luxury Streetwear Redefined.
                    </p>
                </motion.div>

                {!imagesLoaded && (
                    <div className="absolute z-50 flex items-center justify-center inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500">
                        <p className="text-white font-mono animate-pulse tracking-widest text-sm uppercase flex flex-col items-center gap-4">
                            <span className="w-8 h-8 rounded-full border-t-2 border-l-2 border-white animate-spin"></span>
                            Loading Experience
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
