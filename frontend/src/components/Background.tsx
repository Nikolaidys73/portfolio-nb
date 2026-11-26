import { useEffect, useRef } from 'react';

type Star = {
    x: number;
    y: number;
    depth: number;
    radius: number;
    alpha: number;
    phase: number;
    speed: number;
    node: boolean;
    tint: string;
};

type Point = {
    x: number;
    y: number;
    boost: number;
};

function createRng(seed: number) {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const Background = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return;

        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const pointerQuery = window.matchMedia('(pointer: fine)');
        let reduceMotion = motionQuery.matches;
        let finePointer = pointerQuery.matches;

        let width = 0;
        let height = 0;
        let stars: Star[] = [];
        let edges: Array<[number, number]> = [];
        let raf = 0;
        let alive = true;
        let influence = 0;

        const mouse = {
            x: 0,
            y: 0,
            tx: 0,
            ty: 0,
            inside: false,
        };

        const random = createRng(20261126);

        const createField = () => {
            const count = Math.round(Math.min(180, Math.max(96, (width * height) / 12500)));
            stars = Array.from({ length: count }, () => {
                const node = random() < 0.4;
                const roll = random();
                const tint = roll > 0.93 ? '251, 207, 232' : roll > 0.86 ? '196, 181, 253' : '226, 232, 240';
                return {
                    x: 0.03 + random() * 0.94,
                    y: 0.03 + random() * 0.94,
                    depth: node ? 0.55 + random() * 0.45 : 0.28 + random() * 0.45,
                    radius: node ? 0.85 + random() * 1.15 : 0.3 + random() * 0.65,
                    alpha: node ? 0.5 + random() * 0.45 : 0.2 + random() * 0.35,
                    phase: random() * Math.PI * 2,
                    speed: 0.12 + random() * 0.28,
                    node,
                    tint,
                };
            });
            linkStars();
        };

        const linkStars = () => {
            const nodes = stars.reduce<number[]>((list, star, index) => {
                if (star.node) list.push(index);
                return list;
            }, []);
            const seen = new Set<string>();
            const next: Array<[number, number]> = [];
            const limit = Math.min(168, Math.max(110, width * 0.105));

            nodes.forEach((i) => {
                const nearest = nodes
                    .filter((j) => j !== i)
                    .map((j) => {
                        const dx = (stars[i].x - stars[j].x) * width;
                        const dy = (stars[i].y - stars[j].y) * height;
                        return { j, d: Math.hypot(dx, dy) };
                    })
                    .sort((a, b) => a.d - b.d)
                    .slice(0, 2);

                nearest.forEach((item) => {
                    if (item.d > limit) return;
                    const a = Math.min(i, item.j);
                    const b = Math.max(i, item.j);
                    const key = `${a}:${b}`;
                    if (seen.has(key)) return;
                    seen.add(key);
                    next.push([a, b]);
                });
            });

            edges = next;
        };

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            if (stars.length === 0) {
                mouse.x = mouse.tx = width / 2;
                mouse.y = mouse.ty = height / 2;
                createField();
            } else {
                linkStars();
            }
        };

        const project = (star: Star, time: number): Point => {
            let x = star.x * width;
            let y = star.y * height;

            if (!reduceMotion) {
                const drift = 11 * star.depth;
                x += Math.sin(time * star.speed + star.phase) * drift;
                y += Math.cos(time * star.speed * 0.8 + star.phase) * drift * 0.62;
            }

            let boost = 0;
            if (finePointer && influence > 0.01) {
                const ox = ((mouse.x - width / 2) / Math.max(width, 1)) * influence;
                const oy = ((mouse.y - height / 2) / Math.max(height, 1)) * influence;
                x += ox * 24 * star.depth;
                y += oy * 16 * star.depth;

                const dx = x - mouse.x;
                const dy = y - mouse.y;
                const dist = Math.hypot(dx, dy);
                const lens = 250;
                if (dist < lens && dist > 0.4) {
                    const t = dist / lens;
                    const falloff = (1 - t) * (1 - t);
                    const strength = reduceMotion ? 0.45 : 1;
                    const push = falloff * 26 * (0.5 + star.depth * 0.5) * influence * strength;
                    x += (dx / dist) * push;
                    y += (dy / dist) * push;
                    boost = falloff * influence;
                }
            }

            return { x, y, boost };
        };

        const draw = (time: number) => {
            const target = mouse.inside ? 1 : 0;
            influence += (target - influence) * 0.07;
            mouse.x += (mouse.tx - mouse.x) * 0.12;
            mouse.y += (mouse.ty - mouse.y) * 0.12;

            const sky = ctx.createLinearGradient(0, 0, 0, height);
            sky.addColorStop(0, '#08111d');
            sky.addColorStop(0.5, '#070b14');
            sky.addColorStop(1, '#04060d');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, width, height);

            const nebula = ctx.createRadialGradient(width * 0.5, height * 0.28, 0, width * 0.5, height * 0.32, width * 0.5);
            nebula.addColorStop(0, 'rgba(92, 62, 150, 0.14)');
            nebula.addColorStop(0.5, 'rgba(40, 24, 72, 0.04)');
            nebula.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = nebula;
            ctx.fillRect(0, 0, width, height);

            const points = stars.map((star) => project(star, time));
            const reach = Math.min(196, Math.max(124, width * 0.12));

            ctx.lineWidth = 0.7;
            edges.forEach(([a, b]) => {
                const p1 = points[a];
                const p2 = points[b];
                const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                if (dist > reach) return;
                const fade = 1 - dist / reach;
                const boost = (p1.boost + p2.boost) * 0.5;
                const alpha = Math.min(0.32, fade * fade * 0.15 + boost * 0.18);
                ctx.strokeStyle = `rgba(198, 214, 236, ${alpha})`;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            });

            points.forEach((point, index) => {
                const star = stars[index];
                const twinkle = reduceMotion ? 1 : 0.84 + Math.sin(time * star.speed * 1.7 + star.phase) * 0.16;
                const alpha = Math.min(1, star.alpha * twinkle + point.boost * 0.28);
                const radius = star.radius * (1 + point.boost * 0.22);

                if (star.node && star.radius > 1.35) {
                    const glow = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius * 7);
                    glow.addColorStop(0, `rgba(${star.tint}, ${alpha * 0.28})`);
                    glow.addColorStop(1, `rgba(${star.tint}, 0)`);
                    ctx.fillStyle = glow;
                    ctx.beginPath();
                    ctx.arc(point.x, point.y, radius * 7, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.fillStyle = `rgba(${star.tint}, ${alpha})`;
                ctx.beginPath();
                ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
                ctx.fill();
            });

            if (finePointer && influence > 0.04) {
                const lens = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 210);
                lens.addColorStop(0, `rgba(196, 181, 253, ${0.05 * influence})`);
                lens.addColorStop(0.45, `rgba(244, 114, 182, ${0.018 * influence})`);
                lens.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = lens;
                ctx.beginPath();
                ctx.arc(mouse.x, mouse.y, 210, 0, Math.PI * 2);
                ctx.fill();
            }

            const vignette = ctx.createRadialGradient(
                width / 2,
                height / 2,
                Math.min(width, height) * 0.28,
                width / 2,
                height / 2,
                Math.max(width, height) * 0.72,
            );
            vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
            vignette.addColorStop(1, 'rgba(0, 0, 0, 0.42)');
            ctx.fillStyle = vignette;
            ctx.fillRect(0, 0, width, height);
        };

        const loop = (now: number) => {
            if (!alive) return;
            draw(now * 0.001);
            raf = requestAnimationFrame(loop);
        };

        const onMove = (event: MouseEvent) => {
            mouse.tx = event.clientX;
            mouse.ty = event.clientY;
            mouse.inside = true;
        };

        const onOut = (event: MouseEvent) => {
            if (!event.relatedTarget) mouse.inside = false;
        };

        const onMotion = () => {
            reduceMotion = motionQuery.matches;
        };

        const onPointer = () => {
            finePointer = pointerQuery.matches;
        };

        const onVisibility = () => {
            if (!alive) return;
            if (document.hidden) {
                cancelAnimationFrame(raf);
                raf = 0;
                return;
            }
            if (!raf) raf = requestAnimationFrame(loop);
        };

        resize();
        raf = requestAnimationFrame(loop);
        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseout', onOut);
        document.addEventListener('visibilitychange', onVisibility);
        motionQuery.addEventListener('change', onMotion);
        pointerQuery.addEventListener('change', onPointer);

        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseout', onOut);
            document.removeEventListener('visibilitychange', onVisibility);
            motionQuery.removeEventListener('change', onMotion);
            pointerQuery.removeEventListener('change', onPointer);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0"
        />
    );
};

export default Background;
