import React, { useEffect, useState } from 'react';
import './Navbar.css';

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const [isAtTop, setIsAtTop] = useState(true);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            // Check if at the absolute top of the page
            setIsAtTop(currentScrollY < 50);

            // Hide if scrolling down and past 100px. Show if scrolling up.
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsHidden(true);
                setMobileOpen(false); // Close mobile menu when scrolling down
            } else {
                setIsHidden(false);
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        // Initial check
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isHidden ? 'navbar--hidden' : ''} ${isAtTop ? 'navbar--top' : ''}`} aria-label="Primary">
            <div className="nav-inner">
                {/* Brand Logo */}
                <a href="#about" className="logo">
                    TANUSH<span style={{ color: 'var(--accent, #7cff67)' }}>.</span>
                </a>

                {/* Desktop Links */}
                <div className="links">
                    <a href="#about" className="nav-link">About</a>
                    <a href="#skills" className="nav-link">Skills</a>
                    <a href="#projects" className="nav-link">Projects</a>
                    <a href="#experience" className="nav-link">Experience</a>
                    <a href="#contact" className="nav-link">Contact</a>
                </div>

                {/* Mobile Hamburger Toggle */}
                <button
                    className={`mobile-toggle ${mobileOpen ? 'is-open' : ''}`}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-menu"
                    aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                >
                    <span className="line top-line"></span>
                    <span className="line bottom-line"></span>
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            <div id="mobile-menu" className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`}>
                <div className="mobile-menu-inner">
                    <a href="#about" onClick={() => setMobileOpen(false)} className="mobile-nav-link">About</a>
                    <a href="#skills" onClick={() => setMobileOpen(false)} className="mobile-nav-link">Skills</a>
                    <a href="#projects" onClick={() => setMobileOpen(false)} className="mobile-nav-link">Projects</a>
                    <a href="#experience" onClick={() => setMobileOpen(false)} className="mobile-nav-link">Experience</a>
                    <a href="#contact" onClick={() => setMobileOpen(false)} className="mobile-nav-link">Contact</a>
                </div>
            </div>
        </nav>
    );
}