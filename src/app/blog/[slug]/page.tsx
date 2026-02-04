import Link from 'next/link';
import styles from './page.module.css';

// Mock function to simulate fetching data
async function getPost(slug: string) {
    // in a real app, fetch from CMS or database
    return {
        title: 'Top SEO Trends Defining 2026',
        category: 'SEO',
        date: 'February 2, 2026',
        readTime: '5 min read',
        content: `
      <p>Search Engine Optimization is constantly evolving, and 2026 is no exception. As AI becomes more integrated into search engines, the way we optimize content needs to shift fundamentally.</p>
      
      <h2>The Rise of AI Search</h2>
      <p>With search engines now providing direct answers through generative AI, the traditional "10 blue links" are becoming less prominent. This means your content needs to be optimized for answer engine visibility (AEV), not just SEO.</p>
      
      <h2>User Experience as a Ranking Factor</h2>
      <p>Core Web Vitals have been important for years, but now they are critical. Site speed, stability, and interactivity are non-negotiable. Users expect instant interactions and seamless experiences across all devices.</p>
      
      <h2>Video First Content</h2>
      <p>Video content continues to dominate. Integrating video transcripts and optimizing video metadata is essential for capturing search traffic that prefers visual consumption.</p>
      
      <p>In conclusion, staying ahead in 2026 requires agility and a willingness to embrace new technologies. Focus on high-quality, authoritative content that provides real value to your audience.</p>
    `
    };
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
    // In Next.js 15+ params should be awaited if unwrapping is needed, 
    // currently treating as standard server component prop for Next.js 14/15 depending on version.
    // We'll stick to simple access or await if strict.
    // Actuallyparams is an object, let's just use it.
    const { slug } = await params;
    const post = await getPost(slug);

    return (
        <article className={`container ${styles.article}`}>
            <header className={styles.header}>
                <span className={styles.category}>{post.category}</span>
                <h1 className={styles.title}>{post.title}</h1>
                <div className={styles.meta}>
                    {post.date} • {post.readTime}
                </div>
            </header>

            <div className={styles.image}></div>

            <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <Link href="/blog" className={styles.backLink}>
                ← Back to all posts
            </Link>
        </article>
    );
}
