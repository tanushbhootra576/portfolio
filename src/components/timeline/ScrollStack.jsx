import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollStack.css';

gsap.registerPlugin(ScrollTrigger);

export const ScrollStackItem = ({ children, index = 0 }) => {
    const cardRef = useRef(null);
    const exitRef = useRef(null);
    const entranceRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;
        const exitNode = exitRef.current;
        const entranceNode = entranceRef.current;
        if (!card || !exitNode || !entranceNode) return;

        const isEven = index % 2 === 0;

        // 1. Entrance Animation (Innermost Layer)
        const entranceTween = gsap.fromTo(entranceNode, 
            {
                z: -800,
                rotationX: 80,
                rotationY: isEven ? 45 : -45,
                opacity: 0,
                y: 300,
            },
            {
                z: 0,
                rotationX: 0,
                rotationY: 0,
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "back.out(1.2)",
                scrollTrigger: {
                    trigger: card, // trigger based on sticky position
                    start: "top 95%", 
                    toggleActions: "play none none reverse"
                }
            }
        );

        // 2. Exit Animation (Middle Layer)
        const exitTween = gsap.to(exitNode, {
            z: -1000,
            rotationX: -60,
            scale: 0.5,
            opacity: 0,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: card,
                start: `top ${15 + index * 1}%`, 
                end: "bottom top",
                scrub: 1,
            }
        });

        return () => {
            if (entranceTween.scrollTrigger) entranceTween.scrollTrigger.kill();
            entranceTween.kill();
            if (exitTween.scrollTrigger) exitTween.scrollTrigger.kill();
            exitTween.kill();
        };
    }, [index]);

    return (
        <div 
            ref={cardRef} 
            className="scroll-stack-card" 
            style={{ 
                top: `calc(15vh + ${index * 15}px)`, 
                zIndex: index,
                perspective: "1500px"
            }}
        >
            <div ref={exitRef} style={{ width: '100%', height: '100%', transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}>
                <div ref={entranceRef} style={{ width: '100%', height: '100%', transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}>
                    {children}
                </div>
            </div>
        </div>
    );
};

const ScrollStack = ({ children }) => {
    return (
        <div className="scroll-stack-scroller">
            {children}
        </div>
    );
};

export default ScrollStack;