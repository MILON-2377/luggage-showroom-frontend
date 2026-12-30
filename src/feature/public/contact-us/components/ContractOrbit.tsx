"use client";

import { useEffect, useRef } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export function ContactOrbit() {
    const tiles = useRef<(HTMLDivElement | null)[]>([]);
    const ring = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const parent = ring.current?.parentElement;
        if (!parent) return;
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        let radius = 120;
        let angle = -Math.PI / 6;
        let previous = 0;
        let frame = 0;
        const inclination = (58 * Math.PI) / 180;

        function position() {
            tiles.current.forEach((tile, index) => {
                if (!tile) return;
                const phase = angle + (index * (Math.PI * 2)) / 3;
                const x = Math.cos(phase) * radius;
                const y = Math.sin(phase) * radius * Math.cos(inclination);
                const z = Math.sin(phase) * radius * Math.sin(inclination);
                tile.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotate(${Math.cos(phase) * 9}deg)`;
            });
        }

        function measure() {
            radius = Math.min(parent!.clientWidth * 0.44, 155);
            position();
        }

        function animate(time: number) {
            if (!document.hidden) {
                if (previous) angle += (Math.min(time - previous, 50) / 18000) * Math.PI * 2;
                previous = time;
                position();
            } else previous = 0;
            frame = requestAnimationFrame(animate);
        }

        function updateMotion() {
            cancelAnimationFrame(frame);
            previous = 0;
            position();
            if (!media.matches) frame = requestAnimationFrame(animate);
        }

        const observer = new ResizeObserver(measure);
        observer.observe(parent);
        media.addEventListener("change", updateMotion);
        measure();
        updateMotion();
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            media.removeEventListener("change", updateMotion);
        };
    }, []);

    return (
        <>
            <div
                ref={ring}
                className="pointer-events-none absolute left-1/2 top-[43%] aspect-square w-[88%] max-w-[310px] rounded-full border border-[#d8ba7d]/50 shadow-[0_0_18px_rgba(210,175,110,0.08)] [transform:translate(-50%,-50%)_rotateX(58deg)]"
            />
            {[Mail, Phone, MapPin].map((ContactIcon, index) => (
                <div
                    key={index}
                    ref={(node) => {
                        tiles.current[index] = node;
                    }}
                    data-contact-orbit={index}
                    style={{
                        transform: `translate(-50%, -50%) translate3d(${Math.cos(-Math.PI / 6 + (index * Math.PI * 2) / 3) * 120}px, ${Math.sin(-Math.PI / 6 + (index * Math.PI * 2) / 3) * 64}px, ${Math.sin(-Math.PI / 6 + (index * Math.PI * 2) / 3) * 102}px)`,
                    }}
                    className="pointer-events-none absolute left-1/2 top-[43%] flex size-12 items-center justify-center rounded-2xl border border-[#d5bb84]/60 bg-[linear-gradient(135deg,#eee0bd,#b6975f_55%,#806239)] text-[#47351f] shadow-[5px_9px_14px_rgba(0,0,0,0.4),inset_1px_1px_2px_rgba(255,255,255,0.7),inset_-2px_-2px_3px_rgba(70,45,15,0.2)] will-change-transform"
                >
                    <ContactIcon className="size-5" strokeWidth={1.4} aria-hidden="true" />
                </div>
            ))}
        </>
    );
}