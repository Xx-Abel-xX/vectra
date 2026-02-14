import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type HeroVariant = "blueprint" | "dotmatrix" | "scanlines" | "isometric";

interface PageHeroProps {
    children?: React.ReactNode;
    className?: string;
    variant: HeroVariant;
    label?: string;
}

type WaveFn = (px: number, py: number, w: number, h: number, time: number, mxOff: number, myOff: number, phase: number) => number;

export function PageHero({ children, className, variant, label }: PageHeroProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const frameRef = useRef<number>(0);
    const mouseRef = useRef({ x: 0.5, y: 0.5 });
    const smoothMouse = useRef({ x: 0.5, y: 0.5 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let w = 0, h = 0;
        const scale = 4;
        let sw = 0, sh = 0;

        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = 520;
            sw = Math.ceil(w / scale);
            sh = Math.ceil(h / scale);
        };

        const onMouse = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight };
        };

        let time = 0;

        const waveFn: WaveFn = variant === "blueprint" ? flowFieldWaves
            : variant === "dotmatrix" ? radialPulseWaves
                : variant === "scanlines" ? moireWaves
                    : dualSourceWaves;

        const render = () => {
            time += 0.008;

            const sm = smoothMouse.current;
            const rm = mouseRef.current;
            sm.x += (rm.x - sm.x) * 0.03;
            sm.y += (rm.y - sm.y) * 0.03;

            const mxOff = (sm.x - 0.5) * 0.2;
            const myOff = (sm.y - 0.5) * 0.2;
            const phaseShift = sm.x * 2.0 + sm.y * 1.5;

            const imageData = ctx.createImageData(w, h);
            const data = imageData.data;

            for (let sy = 0; sy < sh; sy++) {
                for (let sx = 0; sx < sw; sx++) {
                    const px = sx * scale;
                    const py = sy * scale;
                    const sum = waveFn(px, py, w, h, time, mxOff, myOff, phaseShift);

                    const brightness = (sum + 3.0) / 7.0;
                    const b = Math.max(0, Math.min(1, brightness));
                    const color = Math.floor(b * 47 + 8);

                    for (let dy = 0; dy < scale && (sy * scale + dy) < h; dy++) {
                        for (let dx = 0; dx < scale && (sx * scale + dx) < w; dx++) {
                            const idx = ((sy * scale + dy) * w + (sx * scale + dx)) * 4;
                            data[idx] = color;
                            data[idx + 1] = color + Math.floor(b * 7);
                            data[idx + 2] = color + Math.floor(b * 14);
                            data[idx + 3] = 255;
                        }
                    }
                }
            }

            for (let i = 0; i < data.length; i += 12) {
                const n = (Math.random() - 0.5) * 5;
                data[i] += n; data[i + 1] += n; data[i + 2] += n;
            }

            ctx.putImageData(imageData, 0, 0);
            frameRef.current = requestAnimationFrame(render);
        };

        resize();
        render();
        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMouse);

        return () => {
            cancelAnimationFrame(frameRef.current);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMouse);
        };
    }, [variant]);

    return (
        <div className="relative w-full overflow-hidden bg-[#080808] border-b border-cielo-muted/10" style={{ minHeight: 520 }}>
            <canvas ref={canvasRef} className="absolute inset-0 z-0" style={{ width: "100%", height: "100%" }} />
            {label && (
                <div className="absolute top-32 left-8 z-[2] flex items-center gap-3">
                    <div className="w-6 h-px bg-cielo-muted/30" />
                    <span className="text-[10px] uppercase tracking-[0.3em] text-cielo-muted/40 font-light">
                        {label}
                    </span>
                </div>
            )}
            <div className={cn("relative z-10 flex flex-col justify-end px-6 md:px-12 pb-14 pt-32", className)}>
                {children}
            </div>
        </div>
    );
}

function flowFieldWaves(px: number, py: number, w: number, h: number, time: number, mxOff: number, myOff: number, phase: number): number {
    const nx = px / w + mxOff;
    const ny = py / h + myOff;
    let sum = 0;
    sum += Math.sin((nx * 3 + ny * 2) * Math.PI + time * 1.5 + phase * 0.2) * 0.35;
    sum += Math.sin((nx * 5 - ny * 3) * Math.PI - time * 1.0 + phase * 0.15) * 0.28;
    sum += Math.sin((nx * 8 + ny * 5) * Math.PI + time * 1.8 + phase * 0.1) * 0.18;
    sum += Math.sin((nx * 2 - ny * 7) * Math.PI + time * 0.8 - phase * 0.12) * 0.22;
    sum += Math.sin((nx * 11 + ny * 1) * Math.PI - time * 2.3 + phase * 0.08) * 0.12;
    sum += Math.sin((nx * 1 + ny * 9) * Math.PI + time * 1.2 - phase * 0.1) * 0.14;
    sum += Math.sin((nx * 6 - ny * 4) * Math.PI * 1.7 + time * 2.0) * 0.10;
    sum += Math.sin((nx * 4 + ny * 8) * Math.PI * 1.3 - time * 1.6) * 0.10;
    sum += Math.sin((nx * 13 + ny * 6) * Math.PI + time * 2.8) * 0.06;
    sum += Math.sin((nx * 7 - ny * 11) * Math.PI - time * 1.9) * 0.06;
    return sum;
}

function radialPulseWaves(px: number, py: number, w: number, h: number, time: number, mxOff: number, myOff: number, phase: number): number {
    const centers = [
        { x: 0.25 + mxOff, y: 0.25 - myOff * 0.7, freq: 0.020, speed: 1.6, amp: 0.40 },
        { x: 0.75 - mxOff * 0.8, y: 0.45 + myOff, freq: 0.025, speed: 2.0, amp: 0.35 },
        { x: 0.50 + mxOff * 0.5, y: 0.80 - myOff * 0.5, freq: 0.018, speed: 1.3, amp: 0.38 },
        { x: 0.15 - mxOff * 0.3, y: 0.60 + myOff * 0.8, freq: 0.022, speed: 2.3, amp: 0.28 },
        { x: 0.85 + mxOff * 0.4, y: 0.15 - myOff * 0.4, freq: 0.028, speed: 1.8, amp: 0.25 },
    ];
    let sum = 0;
    for (const c of centers) {
        const dist = Math.sqrt((px - c.x * w) ** 2 + (py - c.y * h) ** 2);
        sum += Math.sin(dist * c.freq - time * c.speed + phase * 0.12) * c.amp;
        sum += Math.sin(dist * c.freq * 2.1 + time * c.speed * 0.65 + phase * 0.08) * c.amp * 0.3;
        sum += Math.sin(dist * c.freq * 3.5 - time * c.speed * 0.35) * c.amp * 0.12;
    }
    return sum;
}

function moireWaves(px: number, py: number, w: number, h: number, time: number, mxOff: number, myOff: number, phase: number): number {
    const a1 = 1 + mxOff * 0.5;
    const a2 = 1 - myOff * 0.5;
    const d1 = (px * a1 + py * a2) * 0.015;
    const d2 = (px * a2 - py * a1 + h) * 0.015;
    const d3 = (px * 0.7 + py * 1.3) * 0.012;
    let sum = 0;
    sum += Math.sin(d1 * 3 + time * 1.5 + phase * 0.12) * 0.35;
    sum += Math.sin(d1 * 6 - time * 0.9 - phase * 0.08) * 0.18;
    sum += Math.sin(d2 * 3.5 - time * 1.3 + phase * 0.1) * 0.35;
    sum += Math.sin(d2 * 5.5 + time * 1.0 - phase * 0.06) * 0.18;
    sum += Math.sin(d3 * 4 + time * 1.8) * 0.15;
    sum += Math.sin(d3 * 8 - time * 1.1) * 0.08;
    sum += Math.sin((py + myOff * h) * 0.04 + time * 0.7) * 0.10;
    sum += Math.sin((px + mxOff * w) * 0.045 - time * 1.1) * 0.10;
    sum += Math.sin(d1 * 10 + time * 2.5) * 0.05;
    sum += Math.sin(d2 * 9 - time * 2.0) * 0.05;
    return sum;
}

function dualSourceWaves(px: number, py: number, w: number, h: number, time: number, mxOff: number, myOff: number, phase: number): number {
    const pts = [
        { x: (0.22 + mxOff) * w, y: (0.30 - myOff * 0.6) * h },
        { x: (0.78 - mxOff * 0.8) * w, y: (0.55 + myOff) * h },
        { x: (0.50 + mxOff * 0.4) * w, y: (0.15 - myOff * 0.3) * h },
        { x: (0.40 - mxOff * 0.5) * w, y: (0.80 + myOff * 0.7) * h },
    ];
    let sum = 0;
    pts.forEach((p, i) => {
        const dist = Math.sqrt((px - p.x) ** 2 + (py - p.y) ** 2);
        const spd = 1.5 + i * 0.4;
        const frq = 0.022 + i * 0.004;
        sum += Math.sin(dist * frq - time * spd + phase * 0.1) * 0.40;
        sum += Math.sin(dist * frq * 2.2 + time * spd * 0.6 + phase * 0.06) * 0.18;
        sum += Math.sin(dist * frq * 3.8 - time * spd * 0.3) * 0.08;
    });
    return sum;
}
