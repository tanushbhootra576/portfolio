import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollRevealText.css';

gsap.registerPlugin(ScrollTrigger);

export const ScrollRevealText = ({ text }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        const words = containerRef.current.querySelectorAll('.reveal-word');
        
        // Use GSAP for buttery smooth, zero-lag scroll scrubbing instead of React re-renders
        const tween = gsap.fromTo(
            words,
            {
                opacity: 0,
                z: 1000,
                x: () => Math.random() * 800 - 400,
                y: () => Math.random() * 800 - 400,
                rotationX: () => Math.random() * 180 - 90,
                rotationY: () => Math.random() * 180 - 90,
                rotationZ: () => Math.random() * 180 - 90,
                scale: () => Math.random() * 3 + 1
            },
            {
                opacity: 1,
                z: 0,
                x: 0,
                y: 0,
                rotationX: 0,
                rotationY: 0,
                rotationZ: 0,
                scale: 1,
                stagger: {
                    each: 0.03,
                    from: "random" // Assembles randomly like decoding a matrix
                },
                ease: "power4.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 95%", 
                    end: "center 40%", 
                    scrub: 1.5, // Ultra smooth 3D interpolation
                }
            }
        );

        return () => {
            if (tween.scrollTrigger) tween.scrollTrigger.kill();
            tween.kill();
        };
    }, []);

    // Split text into words
    const wordsArray = text.split(" ");

    return (
        <section ref={containerRef} className="scroll-reveal-container">
            <div className="scroll-reveal-inner">
                {wordsArray.map((word, i) => (
                    <span key={i} className="reveal-word-wrapper">
                        <span className="reveal-word">{word}</span>
                    </span>
                ))}
            </div>
        </section>
    );
};

export default ScrollRevealText;
