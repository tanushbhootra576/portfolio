import React from 'react';
import './InfiniteMarquee.css';

const itemsRow1 = [
    "BUILDING THE FUTURE",
    "WRITING SCALABLE CODE",
    "CRAFTING EXPERIENCES",
    "LET'S WORK TOGETHER"
];

const itemsRow2 = [
    "FRONTEND ARCHITECTURE",
    "BACKEND SYSTEMS",
    "UI/UX DESIGN",
    "FULLSTACK ENGINEERING"
];

const LoopGroup = ({ items }) => (
    <div className="marquee-loop">
        {items.map((item, index) => (
            <React.Fragment key={index}>
                <span className={index % 2 === 0 ? 'solid-text' : 'outline-text'}>
                    {item}
                </span>
                <span className="separator">❖</span>
            </React.Fragment>
        ))}
        {/* Duplicate internally to ensure the loop is always wide enough for massive monitors */}
        {items.map((item, index) => (
            <React.Fragment key={`dup-${index}`}>
                <span className={index % 2 === 0 ? 'solid-text' : 'outline-text'}>
                    {item}
                </span>
                <span className="separator">❖</span>
            </React.Fragment>
        ))}
    </div>
);

const InfiniteMarquee = () => {
    return (
        <div className="marquee-wrapper">
            <div className="marquee-container left-tilt">
                <div className="marquee-track go-left">
                    <LoopGroup items={itemsRow1} />
                    <LoopGroup items={itemsRow1} aria-hidden="true" />
                </div>
            </div>
            
            <div className="marquee-container right-tilt">
                <div className="marquee-track go-right">
                    <LoopGroup items={itemsRow2} />
                    <LoopGroup items={itemsRow2} aria-hidden="true" />
                </div>
            </div>
        </div>
    );
};

export default InfiniteMarquee;
