import React, { useEffect, useLayoutEffect, useMemo, useRef, useState, useCallback, memo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MasonryItem from './MasonryItem';
import './Masonry.css';

/**
 * Optimized Pro-Level Masonry Component
 */
const MasonryOptimized = memo(
    ({
        items,
        blurToFocus = true,
    }) => {
        const containerRef = useRef(null);
        const [containerWidth, setContainerWidth] = useState(0);
        const [columns, setColumns] = useState(4);
        const [isMobile, setIsMobile] = useState(false);

        // Responsive column count based on viewport
        useLayoutEffect(() => {
            const updateColumns = () => {
                const width = containerRef.current?.offsetWidth || 0;
                const isMobileView = width < 768;
                setIsMobile(isMobileView);

                let cols = 1;
                if (width >= 1500) cols = 5;
                else if (width >= 1000) cols = 4;
                else if (width >= 600) cols = 3;
                else if (width >= 400) cols = 2;
                else cols = 1;

                setColumns(cols);
                setContainerWidth(width);
            };

            const resizeObserver = new ResizeObserver(updateColumns);
            if (containerRef.current) {
                resizeObserver.observe(containerRef.current);
            }

            updateColumns();
            return () => resizeObserver.disconnect();
        }, []);

        // Filter items for mobile (load fewer images)
        const filteredItems = useMemo(() => {
            if (isMobile) return items.slice(0, 8);
            return items;
        }, [items, isMobile]);

        // Compute grid layout (memoized)
        const gridLayout = useMemo(() => {
            if (!containerWidth || !columns || isMobile) return [];

            const colHeights = new Array(columns).fill(0);
            const columnWidth = containerWidth / columns;

            return filteredItems.map((item) => {
                const col = colHeights.indexOf(Math.min(...colHeights));
                const x = columnWidth * col;
                const itemHeight = (item.height / 400) * columnWidth; 

                const position = {
                    x: Math.round(x),
                    y: Math.round(colHeights[col]),
                    w: Math.round(columnWidth),
                    h: Math.round(itemHeight),
                };

                colHeights[col] += itemHeight + 16; // 16px gap

                return { ...item, position };
            });
        }, [filteredItems, containerWidth, columns, isMobile]);

        const maxHeight = useMemo(() => {
            if (!gridLayout.length) return 0;
            return Math.max(...gridLayout.map((item) => item.position.y + item.position.h));
        }, [gridLayout]);

        // --- Pro-Level Desktop GSAP Animations ---
        useEffect(() => {
            if (isMobile || !gridLayout.length) return;
            gsap.registerPlugin(ScrollTrigger);

            const itemsElements = containerRef.current?.querySelectorAll('.item-wrapper') || [];
            if (!itemsElements.length) return;

            // 1. ScrollTrigger Batch Entrance
            gsap.set(itemsElements, { y: 80, opacity: 0, scale: 0.9, rotationX: 5 });

            ScrollTrigger.batch(itemsElements, {
                start: "top 90%",
                onEnter: (batch) => {
                    gsap.to(batch, {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        rotationX: 0,
                        stagger: 0.1,
                        duration: 0.8,
                        ease: 'back.out(1.2)',
                        overwrite: true
                    });
                },
                once: true
            });

            // 2. Advanced Sibling Blur Hover Effect
            const onMouseEnter = (e) => {
                const hoveredItem = e.currentTarget;
                gsap.to(itemsElements, {
                    filter: (i, el) => el === hoveredItem ? 'blur(0px) brightness(1.1)' : 'blur(5px) brightness(0.4) grayscale(60%)',
                    scale: (i, el) => el === hoveredItem ? 1.05 : 0.95,
                    opacity: (i, el) => el === hoveredItem ? 1 : 0.6,
                    zIndex: (i, el) => el === hoveredItem ? 10 : 1,
                    duration: 0.4,
                    ease: 'power3.out',
                    overwrite: 'auto'
                });
            };

            const onMouseLeave = () => {
                gsap.to(itemsElements, {
                    filter: 'blur(0px) brightness(1) grayscale(0%)',
                    scale: 1,
                    opacity: 1,
                    zIndex: 1,
                    duration: 0.4,
                    ease: 'power3.out',
                    overwrite: 'auto'
                });
            };

            // Only apply hover if blurToFocus is requested
            if (blurToFocus) {
                itemsElements.forEach(el => {
                    el.addEventListener('mouseenter', onMouseEnter);
                    el.addEventListener('mouseleave', onMouseLeave);
                });
            }

            return () => {
                ScrollTrigger.getAll().forEach(t => t.kill());
                itemsElements.forEach(el => {
                    el.removeEventListener('mouseenter', onMouseEnter);
                    el.removeEventListener('mouseleave', onMouseLeave);
                });
            };
        }, [gridLayout, isMobile, blurToFocus]);

        // --- Mobile GSAP Entrance Animation ---
        useEffect(() => {
            if (!isMobile) return;
            gsap.registerPlugin(ScrollTrigger);

            const cards = containerRef.current?.querySelectorAll('.hgal-card') || [];
            if (!cards.length) return;

            gsap.set(cards, { opacity: 0, x: 60, scale: 0.85 });

            ScrollTrigger.batch(cards, {
                start: "top 85%",
                onEnter: (batch) => {
                    gsap.to(batch, {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        stagger: 0.1,
                        duration: 0.8,
                        ease: 'back.out(1.2)',
                        overwrite: true
                    });
                },
                once: true
            });

            return () => ScrollTrigger.getAll().forEach(t => t.kill());
        }, [isMobile, filteredItems]);

        const handleItemClick = useCallback((item) => {
            if (item.url && item.url !== '#') {
                window.open(item.url, '_blank', 'noopener');
            }
        }, []);

        // --- Render Mobile ---
        if (isMobile) {
            return (
                <div className="hgal-wrapper" ref={containerRef}>
                    <div className="hgal-track" style={{ justifyContent: 'center' }}>
                        {filteredItems.map((item) => (
                            <div
                                key={item.id}
                                className="hgal-card"
                                onClick={() => handleItemClick(item)}
                                style={{ cursor: 'pointer' }}
                            >
                                <img
                                    src={item.img}
                                    alt={item.id}
                                    className="hgal-img"
                                    loading="lazy"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            );
        }

        // --- Render Desktop ---
        return (
            <div
                ref={containerRef}
                className="masonry-container"
                style={{ height: `${maxHeight}px`, perspective: '1200px' }}
            >
                <div className="masonry-list" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    {gridLayout.map((item) => (
                        <MasonryItem
                            key={item.id}
                            item={item}
                            position={item.position}
                            animate={false} // Disable old inline willChange animation
                            blurToFocus={false} // We handle it natively in the parent now
                            isMobile={isMobile}
                            onClick={handleItemClick}
                        />
                    ))}
                </div>
            </div>
        );
    }
);

MasonryOptimized.displayName = 'MasonryOptimized';

export default MasonryOptimized;
