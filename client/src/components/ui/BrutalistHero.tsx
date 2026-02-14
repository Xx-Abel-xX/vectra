import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function BrutalistHero({
    children,
    className,
}: {
    children?: React.ReactNode;
    className?: string;
}) {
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
            h = canvas.height = window.innerHeight;
            sw = Math.ceil(w / scale);
            sh = Math.ceil(h / scale);
        };

        const onMouse = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight };
        };

        let time = 0;

        const sources = [
            { x: 0.12, y: 0.18, freq: 0.022, speed: 1.6, amp: 0.38 },
            { x: 0.88, y: 0.22, freq: 0.028, speed: 2.0, amp: 0.35 },
            { x: 0.50, y: 0.82, freq: 0.020, speed: 1.3, amp: 0.42 },
            { x: 0.22, y: 0.72, freq: 0.026, speed: 2.2, amp: 0.30 },
            { x: 0.78, y: 0.55, freq: 0.030, speed: 1.8, amp: 0.33 },
            { x: 0.42, y: 0.38, freq: 0.018, speed: 1.4, amp: 0.28 },
            { x: 0.65, y: 0.15, freq: 0.024, speed: 2.5, amp: 0.25 },
            { x: 0.35, y: 0.90, freq: 0.032, speed: 1.1, amp: 0.30 },
        ];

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

                    let sum = 0;
                    for (let i = 0; i < sources.length; i++) {
                        const src = sources[i];
                        const dir = i % 2 === 0 ? 1 : -0.7;
                        const dirY = i % 2 === 0 ? -0.6 : 1;
                        const srcX = (src.x + mxOff * dir) * w;
                        const srcY = (src.y + myOff * dirY) * h;
                        const dx = px - srcX;
                        const dy = py - srcY;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        sum += Math.sin(dist * src.freq - time * src.speed + phaseShift * 0.2) * src.amp;
                        sum += Math.sin(dist * src.freq * 1.8 + time * src.speed * 0.7 + phaseShift * 0.1) * src.amp * 0.3;
                        sum += Math.sin(dist * src.freq * 3.2 - time * src.speed * 0.4) * src.amp * 0.12;
                    }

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
    }, []);

    return (
        <div className="relative h-screen w-full overflow-hidden bg-[#080808]">
            <canvas ref={canvasRef} className="absolute inset-0 z-0" />
            <div className={cn("relative z-10 h-full flex flex-col items-center justify-center", className)}>
                {children}
            </div>
        </div>
    );
}
