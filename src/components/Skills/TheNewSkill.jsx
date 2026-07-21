"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DomeGallery from "./DomeGallery";
import "./TheNewSkill.css";

const KineticText = ({ text, className }) => {
    return (
        <span className={className} style={{ display: 'inline-block' }}>
            {text.split('').map((char, i) => (
                <span 
                    key={i} 
                    className="k-char" 
                    style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                >
                    {char}
                </span>
            ))}
        </span>
    );
};

export default function TheNewSkill() {
    const containerRef = useRef(null);
    const stickyRef = useRef(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=600%", // Extended scrolling for more content
                    scrub: 1.5,
                    pin: stickyRef.current,
                }
            });

            gsap.to(".k-bg-marquee-inner", {
                xPercent: -50,
                ease: "none",
                duration: 20,
                repeat: -1
            });

            // Removed Progress Bar GSAP sync

            const btn = document.querySelector('.k-btn');
            if (btn) {
                btn.addEventListener('mousemove', (e) => {
                    const rect = btn.getBoundingClientRect();
                    const x = (e.clientX - rect.left - rect.width / 2) * 0.4;
                    const y = (e.clientY - rect.top - rect.height / 2) * 0.4;
                    gsap.to(btn, { x, y, duration: 0.5, ease: 'power2.out' });
                });
                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
                });
            }

            // Cinematic 3D Hyper-Snap
            const createStreamIn = (selector) => {
                const chars = gsap.utils.toArray(`${selector} .k-char`);
                return gsap.fromTo(chars, 
                    { 
                        opacity: 0, 
                        z: -2000, 
                        rotationX: 80, 
                        rotationY: () => gsap.utils.random(-20, 20),
                        scaleY: 3, 
                        scaleX: 0.2, 
                        transformOrigin: "50% 50% -500px" // Adds incredible depth
                    },
                    { 
                        opacity: 1, 
                        z: 0,
                        rotationX: 0,
                        rotationY: 0,
                        scaleY: 1,
                        scaleX: 1,
                        stagger: {
                            amount: 0.6,
                            from: "center", // Unfolds from center out
                            ease: "power2.out"
                        },
                        duration: 1.8, 
                        ease: "back.out(1.8)" // Aggressive snap
                    }
                );
            };

            // Explode past camera
            const createStreamOut = (selector) => {
                const chars = gsap.utils.toArray(`${selector} .k-char`);
                return gsap.to(chars, 
                    { 
                        opacity: 0, 
                        z: 1500, // Flies forward past the viewer
                        rotationZ: () => gsap.utils.random(-45, 45), 
                        rotationX: () => gsap.utils.random(-45, 45),
                        scale: 3,
                        stagger: { 
                            amount: 0.4, 
                            from: "random", // Shatters randomly
                            ease: "power1.in"
                        }, 
                        duration: 1.2, 
                        ease: "power4.in" 
                    }
                );
            };

            gsap.set(".k-desc-block", { opacity: 0, y: 30, display: "none" });

            // Ensure only one text is visible at a time to prevent overlapping
            const showDesc = (selector) => {
                return gsap.to(selector, { display: "flex", opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
            };
            const hideDesc = (selector) => {
                return gsap.to(selector, { opacity: 0, y: -30, duration: 0.4, ease: "power2.in", onComplete: () => gsap.set(selector, { display: "none" }) });
            };

            // ==========================================
            // TIMELINE SEQUENCE
            // ==========================================

            // 1. FRONTEND
            tl.add(createStreamIn(".k-text-1"))
              .add(showDesc(".k-desc-1"), "<0.4")
              .add(createStreamOut(".k-text-1"), "+=0.8")
              .add(hideDesc(".k-desc-1"), "<");

            // 2. BACKEND
            tl.add(createStreamIn(".k-text-2"), "-=0.1")
              .add(showDesc(".k-desc-2"), "<0.4")
              .add(createStreamOut(".k-text-2"), "+=0.8")
              .add(hideDesc(".k-desc-2"), "<");

            // 3. AI & CLOUD
            tl.add(createStreamIn(".k-text-3"), "-=0.1")
              .add(showDesc(".k-desc-3"), "<0.4")
              .add(createStreamOut(".k-text-3"), "+=0.8")
              .add(hideDesc(".k-desc-3"), "<");

            // 4. OPEN SOURCE
            tl.add(createStreamIn(".k-text-4"), "-=0.1")
              .add(showDesc(".k-desc-4"), "<0.4")
              .add(createStreamOut(".k-text-4"), "+=0.8")
              .add(hideDesc(".k-desc-4"), "<");

            // 5. THE GLOBE REVEAL
            // Starts extremely zoomed in (covering full screen) and slowly scales down to 1 as you scroll
            tl.fromTo(".k-globe-wrapper", 
                { scale: 15, opacity: 0 }, 
                { scale: 1, opacity: 1, duration: 3, ease: "power2.out" },
                "-=0.2"
              )
              .add(showDesc(".k-desc-5"), "<1.0")
              // Additional subtle scale as you continue to scroll
              .to(".k-globe-wrapper", { scale: 0.9, duration: 2, ease: "none" })
              .to({}, { duration: 1.5 }); // Pause at end to prevent unpin glitch

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="k-container">
            <div ref={stickyRef} className="k-sticky">
                
                {/* 1. Ambient Background Marquee */}
                <div className="k-bg-marquee">
                    <div className="k-bg-marquee-inner">
                        INNOVATE • ENGINEER • OPTIMIZE • CREATE • SCALE • 
                    </div>
                </div>

                {/* Removed Progress Bar */}
              
                {/* Massive Typography Stages */}
                <div className="k-stage">
                    
                    {/* Stage 1: Frontend */}
                    <div className="k-text-layer k-text-1">
                        <KineticText text="FRONTEND" className="k-huge-text" />
                    </div>
                    <div className="k-desc-block k-desc-1">
                        <div className="k-desc-inner">
                            <h3>01 // Immersive UI</h3>
                            <p>I build ecosystems using React, GSAP, and WebGL. Fluid, physics-driven, and meticulously optimized for maximum aesthetic impact.</p>
                        </div>
                    </div>

                    {/* Stage 2: Backend */}
                    <div className="k-text-layer k-text-2">
                        <KineticText text="BACKEND" className="k-huge-text" />
                    </div>
                    <div className="k-desc-block k-desc-2">
                        <div className="k-desc-inner">
                            <h3>02 // Architecture</h3>
                            <p>Building the invisible engine. Scalable Node.js architectures and hyper-optimized databases that never break a sweat.</p>
                        </div>
                    </div>

                    {/* Stage 3: AI & Cloud */}
                    <div className="k-text-layer k-text-3">
                        <KineticText text="AI & CLOUD" className="k-huge-text" />
                    </div>
                    <div className="k-desc-block k-desc-3">
                        <div className="k-desc-inner">
                            <h3>03 // Intelligence</h3>
                            <p>Deploying smart models and scalable cloud infrastructure. Bridging the gap between raw data and actionable AI intelligence.</p>
                        </div>
                    </div>

                    {/* Stage 4: Open Source */}
                    <div className="k-text-layer k-text-4">
                        <KineticText text="ENGINEER" className="k-huge-text" />
                    </div>
                    <div className="k-desc-block k-desc-4">
                        <div className="k-desc-inner">
                            <h3>04 // Ecosystems</h3>
                            <p>Active contributor and creator of zero-dependency toolkits. I solve complex lifecycle problems at their absolute root.</p>
                        </div>
                    </div>

                    {/* Stage 5: Globe Reveal */}
                    <div className="k-globe-wrapper">
                        <div style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}>
                            <DomeGallery activeSkillIndex={0} />
                        </div>
                    </div>
                    <div className="k-desc-block k-desc-5">
                        <div className="k-desc-inner k-desc-center">
                            <h3 className="glow-text">Ready to create?</h3>
                            <p>Let's build something the world has never seen before.</p>
                            <a href="mailto:tanush.bhootra@vitstudent.ac.in" className="k-btn">Start a Project</a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}