import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
    const [enabled, setEnabled] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [hidden, setHidden] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const springConfig = { damping: 24, stiffness: 280, mass: 0.45 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const media = window.matchMedia('(pointer: fine) and (min-width: 768px)');
        const sync = () => setEnabled(media.matches);
        sync();
        media.addEventListener('change', sync);
        return () => media.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const moveCursor = (event: MouseEvent) => {
            cursorX.set(event.clientX);
            cursorY.set(event.clientY);
        };

        const handleMouseOver = (event: MouseEvent) => {
            const target = event.target as HTMLElement | null;
            if (!target) return;
            const field = target.closest('input, textarea, select');
            const interactive = target.closest('a, button');
            setHidden(Boolean(field));
            setIsHovering(Boolean(interactive) && !field);
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY, enabled]);

    if (!enabled) return null;

    return (
        <>
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[10000] h-1.5 w-1.5 rounded-full bg-white"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                    opacity: hidden ? 0 : 1,
                }}
            />
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border border-pink-200/70"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                    opacity: hidden ? 0 : 1,
                }}
                animate={{
                    height: isHovering ? 48 : 28,
                    width: isHovering ? 48 : 28,
                    backgroundColor: isHovering ? 'rgba(244, 114, 182, 0.08)' : 'transparent',
                    borderColor: isHovering ? 'rgba(196, 181, 253, 0.9)' : 'rgba(255, 255, 255, 0.45)',
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 24, mass: 0.4 }}
            />
        </>
    );
};

export default CustomCursor;
