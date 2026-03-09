import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor({ hoverText, theme }: { hoverText: string | null; theme?: string | null }) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // Use framer-motion values for smooth interpolation
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Spring configuration for the "magnetic" trailing effect
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        window.addEventListener('mousemove', updateMousePosition);
        return () => window.removeEventListener('mousemove', updateMousePosition);
    }, [cursorX, cursorY]);

    const isHovering = !!hoverText;

    return (
        <>
            {/* Primary Dot - Follows Instantly */}
            <motion.div
                className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9999] transition-colors duration-300 hidden md:block ${theme === 'neon'
                    ? 'w-2 h-2 bg-[#00C3FF] shadow-[0_0_15px_#00C3FF]'
                    : 'w-3 h-3 bg-pureWhite mix-blend-difference'
                    }`}
                style={{
                    x: theme === 'neon' ? mousePosition.x - 4 : mousePosition.x - 6,
                    y: theme === 'neon' ? mousePosition.y - 4 : mousePosition.y - 6,
                }}
                animate={{
                    scale: isHovering ? 0 : 1,
                    opacity: isHovering ? 0 : 1,
                }}
                transition={{ duration: 0.2 }}
            />

            {/* Trailing Ring - Spring Physics */}
            <motion.div
                className="fixed top-0 left-0 border rounded-full pointer-events-none z-[9998] hidden md:flex items-center justify-center mix-blend-difference text-center"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    width: isHovering ? 56 : 32,
                    height: isHovering ? 56 : 32,
                    backgroundColor: 'transparent',
                    borderColor: isHovering ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.3)',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
            >
                {isHovering && (
                    <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[8px] leading-[1] font-mono text-pureWhite tracking-[0.2em] uppercase font-bold"
                    >
                        {hoverText}
                    </motion.span>
                )}
            </motion.div>
        </>
    );
}
