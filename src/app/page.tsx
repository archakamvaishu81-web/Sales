import Link from 'next/link';
import Card from '@/components/ui/Card';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>Next-Gen Marketing</div>
          <h1 className={styles.heroTitle}>
            Scale Your Brand With <br />
            <span>Intelligent Marketing</span>
          </h1>
          <p className={styles.heroSubtitle}>
            We combine data-driven strategies with creative excellence to deliver
            exceptional growth for forward-thinking brands.
          </p>
          <div className={styles.heroButtons}>
            <Link href="#contact" className="btn btn-primary">
              Start Your Journey
            </Link>
            <Link href="#services" className="btn btn-outline">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`container ${styles.section}`}>
        <div className={styles.sectionTitle}>
          <h2>Our Expertise</h2>
          <p>Comprehensive solutions tailored to your growth goals.</p>
        </div>

        <div className={styles.grid}>
          <Card
            title="SEO Optimization"
            description="Dominate search rankings and drive organic traffic with our technical SEO and content strategies."
            icon={<span>🔍</span>}
          />
          <Card
            title="Social Media Marketing"
            description="Engage your audience and build community with compelling social campaigns across all platforms."
            icon={<span>📱</span>}
          />
          <Card
            title="Pay-Per-Click"
            description="Maximize ROI with precision-targeted ad campaigns managed by our certified experts."
            icon={<span>💸</span>}
          />
          <Card
            title="Content Strategy"
            description="Tell your brand story effectively with high-quality content that resonates and converts."
            icon={<span>📝</span>}
          />
          <Card
            title="Email Marketing"
            description="Nurture leads and retain customers with personalized automated email workflows."
            icon={<span>📧</span>}
          />
          <Card
            title="Analytics & Reporting"
            description="Gain actionable insights with transparent reporting and real-time performance dashboards."
            icon={<span>📊</span>}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="container">
        <div className={styles.cta}>
          <div className={styles.ctaContent}>
            <h2>Ready to Elevate Your Business?</h2>
            <p>Join hundreds of successful brands who have transformed their digital presence with us.</p>
            <Link href="/contact" style={{ backgroundColor: 'white', color: 'var(--primary)' }} className="btn">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
