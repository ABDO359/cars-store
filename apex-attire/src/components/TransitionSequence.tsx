import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const TOTAL_FRAMES = 120;
const FRAME_PREFIX = '/transition-1/ezgif-frame-';
const FRAME_EXTENSION = '.png';

export function TransitionSequence() {
    const containerRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Track scroll progress purely over this component's height
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"] // Start when top enters bottom of screen, end when bottom hits bottom of screen
    });

    // Map scroll 0-1 to frame index 1-120
    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, TOTAL_FRAMES]);

    // Dissolve Fade Out: Keep opacity 1 until the last 15% of the scroll, then fade to 0
    const canvasOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0]);

    // Preload images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new Image();
            const paddedIndex = i.toString().padStart(3, '0');
            img.src = `${FRAME_PREFIX}${paddedIndex}${FRAME_EXTENSION}`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === TOTAL_FRAMES) {
                    setImages(loadedImages);
                    setImagesLoaded(true);
                }
            };
            img.onerror = () => {
                console.warn(`Failed to load frame ${i}`);
                loadedCount++; // prevent infinite wait if some frames are missing
            }
            loadedImages.push(img);
        }
    }, []);

    // Draw frame on canvas when scroll or images change
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current || images.length === 0) return;

        const ctx = canvasRef.current.getContext('2d');
        if (!ctx) return;

        // Draw function
        const render = (val: number) => {
            const index = Math.max(1, Math.min(TOTAL_FRAMES, Math.floor(val))) - 1;
            const img = images[index];

            if (img && img.complete) {
                // Resize canvas logic to 'cover' the screen
                const canvas = canvasRef.current!;
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                const hRatio = canvas.width / img.width;
                const vRatio = canvas.height / img.height;
                const ratio = Math.max(hRatio, vRatio);
                const centerShift_x = (canvas.width - img.width * ratio) / 2;
                const centerShift_y = (canvas.height - img.height * ratio) / 2;

                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(
                    img,
                    0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
                );
            }
        };

        // Render initially
        render(frameIndex.get());

        // Subscribe to scroll updates
        const unsubscribe = frameIndex.on("change", render);

        // Handle window resize
        const handleResize = () => render(frameIndex.get());
        window.addEventListener('resize', handleResize);

        return () => {
            unsubscribe();
            window.removeEventListener('resize', handleResize);
        };
    }, [frameIndex, images, imagesLoaded]);

    return (
        <section
            ref={containerRef}
            className="w-full relative bg-black z-30"
            // Make section tall enough to scroll through 120 frames comfortably
            // Add negative margin bottom so the next section visually sits perfectly underneath this one to reveal it on fade out
            style={{ height: '300vh', marginBottom: '-100vh' }}
        >
            <div className="sticky top-0 w-full h-screen overflow-hidden">
                {!imagesLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-silver text-sm tracking-widest uppercase">
                        Loading Sequence...
                    </div>
                )}

                <motion.canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover"
                    style={{ opacity: canvasOpacity }}
                />
            </div>
        </section>
    );
}
