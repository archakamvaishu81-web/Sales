"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <nav className={`container ${styles.nav}`}>
                <Link href="/" className={styles.logo}>
                    ELEVATE
                </Link>

                <div className={styles.links}>
                    <Link href="/" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>
                        Home
                    </Link>
                    <Link href="/blog" className={`${styles.link} ${pathname === '/blog' ? styles.active : ''}`}>
                        Blog
                    </Link>
                    <Link href="/#services" className={styles.link}>
                        Services
                    </Link>
                    <Link href="/#contact" className="btn btn-primary">
                        Get Started
                    </Link>
                </div>

                <button className={styles.mobileMenuBtn}>
                    ☰
                </button>
            </nav>
        </header>
    );
}
