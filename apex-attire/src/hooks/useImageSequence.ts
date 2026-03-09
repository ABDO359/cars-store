import { useScroll, useMotionValueEvent } from 'framer-motion';
import { useEffect, useRef, useState, useCallback } from 'react';

interface UseImageSequenceProps {
    sequencePath: string; // e.g., '/sequences/hero-entry/'
    frameCount: number;
    scrollRange?: [number, number]; // e.g., [0, 0.2]
    extension?: string;
    imagePrefix?: string;
    progress?: import('framer-motion').MotionValue<number>;
}

export function useImageSequence({ sequencePath, frameCount, scrollRange = [0, 1], extension = 'png', imagePrefix = 'ezgif-frame-', progress }: UseImageSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const defaultScroll = useScroll();
    const sourceProgress = progress || defaultScroll.scrollYProgress;

    const [imagesLoaded, setImagesLoaded] = useState(false);

    const drawImageToCanvas = useCallback((context: CanvasRenderingContext2D, canvas: HTMLCanvasElement, img: HTMLImageElement) => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        const canvasAspect = canvas.width / canvas.height;
        const imgAspect = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;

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

        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }, []);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const images: HTMLImageElement[] = [];

        // Synchronously set up the first frame drawing as soon as it loads
        const firstImg = new Image();
        firstImg.src = `${sequencePath}${imagePrefix || ''}001.${extension}`;
        firstImg.onload = () => {
            if (canvasRef.current) {
                const ctx = canvasRef.current.getContext('2d');
                if (ctx) {
                    canvasRef.current.width = window.innerWidth;
                    canvasRef.current.height = window.innerHeight;
                    drawImageToCanvas(ctx, canvasRef.current, firstImg);
                }
            }
        };

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            const paddedIndex = i.toString().padStart(3, '0');
            img.src = `${sequencePath}${imagePrefix || ''}${paddedIndex}.${extension}`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImagesLoaded(true);
                }
            };
            images.push(img);
        }
        imagesRef.current = images;
        setImagesLoaded(true); // Allow drawing whatever frames are ready immediately
    }, [sequencePath, frameCount, extension, imagePrefix, drawImageToCanvas]);

    useMotionValueEvent(sourceProgress, 'change', (latestIndex) => {
        if (!canvasRef.current || !imagesLoaded) return;
        const context = canvasRef.current.getContext('2d');
        if (!context) return;

        let progress = latestIndex;
        if (scrollRange) {
            const [start, end] = scrollRange;
            if (latestIndex <= start) progress = 0;
            else if (latestIndex >= end) progress = 1;
            else progress = (latestIndex - start) / (end - start);
        }

        const index = Math.round(progress * (frameCount - 1));

        if (imagesRef.current.length === 0) return;
        const safeIndex = Math.min(Math.max(index, 0), imagesRef.current.length - 1);
        const img = imagesRef.current[safeIndex];

        if (img && img.complete) {
            drawImageToCanvas(context, canvasRef.current, img);
        }
    });

    // Handle window resize to match full viewport for cinematic effect
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;

                // Redraw current frame immediately after resize
                const latestIndex = sourceProgress.get();
                let progress = latestIndex;
                if (scrollRange) {
                    const [start, end] = scrollRange;
                    if (latestIndex <= start) progress = 0;
                    else if (latestIndex >= end) progress = 1;
                    else progress = (latestIndex - start) / (end - start);
                }
                const currentIndex = Math.round(progress * (frameCount - 1));

                const img = imagesRef.current[currentIndex];
                if (img && img.complete) {
                    const context = canvasRef.current.getContext('2d');
                    if (context) {
                        drawImageToCanvas(context, canvasRef.current, img);
                    }
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial sizing

        return () => window.removeEventListener('resize', handleResize);
    }, [sourceProgress, scrollRange, frameCount, drawImageToCanvas]);

    return { canvasRef, imagesLoaded };
}
