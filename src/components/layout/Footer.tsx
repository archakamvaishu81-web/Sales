import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.col}>
                        <h3>ELEVATE</h3>
                        <p>Elevating brands through data-driven digital marketing strategies.</p>
                    </div>

                    <div className={styles.col}>
                        <h3>Services</h3>
                        <ul>
                            <li><Link href="#">SEO Optimization</Link></li>
                            <li><Link href="#">Social Media</Link></li>
                            <li><Link href="#">Content Marketing</Link></li>
                            <li><Link href="#">PPC Campaigns</Link></li>
                        </ul>
                    </div>

                    <div className={styles.col}>
                        <h3>Company</h3>
                        <ul>
                            <li><Link href="/blog">Blog</Link></li>
                            <li><Link href="#">About Us</Link></li>
                            <li><Link href="#">Careers</Link></li>
                            <li><Link href="#">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    &copy; {new Date().getFullYear()} ELEVATE Marketing. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
