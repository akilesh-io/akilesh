"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Index({ children }) {
    const magnetic = useRef(null);

    useEffect(() => {
        const magEl = magnetic.current;
        if (!magEl) return;

        const xTo = gsap.quickTo(magEl, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
        const yTo = gsap.quickTo(magEl, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const { height, width, left, top } = magEl.getBoundingClientRect();
            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);
            xTo(x * 0.35);
            yTo(y * 0.35);
        };

        const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
        };

        magEl.addEventListener("mousemove", handleMouseMove);
        magEl.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            magEl.removeEventListener("mousemove", handleMouseMove);
            magEl.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <span ref={magnetic} style={{ display: 'inline-flex' }}>
            {children}
        </span>
    );
}
