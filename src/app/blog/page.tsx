import Link from 'next/link';
import Card from '@/components/ui/Card'; // Reusing Card for layout if needed, but using custom styles here
import styles from './page.module.css';

const BLOG_POSTS = [
    {
        slug: 'seo-trends-2026',
        title: 'Top SEO Trends Defining 2026',
        excerpt: 'Discover the latest changes in search algorithms and how to stay ahead of the curve.',
        date: 'February 2, 2026',
        category: 'SEO',
        readTime: '5 min read'
    },
    {
        slug: 'social-media-algorithms',
        title: 'Understanding Social Media Algorithms',
        excerpt: 'A deep dive into how major platforms prioritize content and how you can leverage it.',
        date: 'January 28, 2026',
        category: 'Social Media',
        readTime: '7 min read'
    },
    {
        slug: 'content-marketing-strategy',
        title: 'Building a Content Strategy That Converts',
        excerpt: 'Learn the pillars of a successful content marketing strategy for B2B businesses.',
        date: 'January 20, 2026',
        category: 'Content',
        readTime: '6 min read'
    },
    {
        slug: 'email-automation-guide',
        title: 'The Ultimate Guide to Email Automation',
        excerpt: 'Automate your customer journey and increase retention with these proven workflows.',
        date: 'January 15, 2026',
        category: 'Email Marketing',
        readTime: '8 min read'
    },
    {
        slug: 'ai-in-marketing',
        title: 'How AI is Reshaping Digital Marketing',
        excerpt: 'Strategies to integrate artificial intelligence into your marketing stack effectively.',
        date: 'January 10, 2026',
        category: 'Technology',
        readTime: '4 min read'
    },
    {
        slug: 'brand-storytelling',
        title: 'The Art of Brand Storytelling',
        excerpt: 'Connect with your audience on an emotional level through authentic storytelling.',
        date: 'January 5, 2026',
        category: 'Branding',
        readTime: '5 min read'
    }
];

export default function Blog() {
    return (
        <>
            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.title}>Latest Insights</h1>
                    <p className={styles.subtitle}>
                        Expert analysis, trends, and strategies to help you navigate the digital landscape.
                    </p>
                </div>
            </div>

            <div className={`container ${styles.grid}`}>
                {BLOG_POSTS.map((post) => (
                    <div key={post.slug} className={`glass-card ${styles.blogCard}`}>
                        <div className={styles.cardImage}></div>
                        <div className={styles.meta}>
                            {post.category} • {post.readTime}
                        </div>
                        <h2 className={styles.cardTitle}>{post.title}</h2>
                        <p className={styles.excerpt}>{post.excerpt}</p>
                        <Link href={`/blog/${post.slug}`} className={styles.readMore}>
                            Read Article <span>→</span>
                        </Link>
                    </div>
                ))}
            </div>
        </>
    );
}
