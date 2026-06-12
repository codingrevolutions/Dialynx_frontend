import { api } from '../../lib/api.js';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import Link from 'next/link';
import Image from 'next/image';
import styles from './BlogIndex.module.css';

export const metadata = {
  title: 'Medical Blog & Patient Education | DIALYNX',
  description: 'Read medical advice, hospitalization guidelines, and recovery tips written by certified specialists and operating surgeons at DIALYNX.',
};

export default async function BlogIndex() {
  let blogs = [];

  try {
    const res = await api.getBlogs();
    blogs = res.data;
  } catch (err) {
    console.error('Failed to fetch blog posts', err);
  }

  // Calculate dynamic reading time based on content length
  const getReadingTime = (text) => {
    const wordsPerMinute = 200;
    const noOfWords = text.split(/\s+/).length;
    const minutes = Math.ceil(noOfWords / wordsPerMinute);
    return `${minutes} Min Read`;
  };

  return (
    <div className={`container ${styles.blogContainer}`}>
      <div className={styles.header}>
        <h1>Patient Education & Medical Blog</h1>
        <p className="text-muted">Stay informed with recovery guides, surgical comparison charts, and health advice from our surgical panel.</p>
      </div>

      {blogs.length > 0 ? (
        <div className={styles.grid}>
          {blogs.map((post) => (
            <Card key={post.id} className={styles.card} hover={true}>
              <div className={styles.imageWrapper}>
                {post.coverImage ? (
                  <Image 
                    src={post.coverImage} 
                    alt={post.title} 
                    className={styles.image}
                    width={360}
                    height={200}
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div className={styles.imagePlaceholder}>DIALYNX MEDICAL</div>
                )}
                <span className={styles.readTime}>{getReadingTime(post.content)}</span>
              </div>
              
              <div className={styles.cardBody}>
                <span className={styles.authorBadge}>By {post.author}</span>
                <h3>{post.title}</h3>
                <p className={styles.excerpt}>{post.excerpt}</p>
                
                <div className={styles.cardFooter}>
                  <span className={styles.date}>
                    📅 {new Date(post.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                  </span>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="outline" size="sm">Read Article</Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className={styles.noResults}>
          <h3>No articles found</h3>
          <p className="text-muted">We currently do not have any patient education articles published.</p>
        </div>
      )}
    </div>
  );
}
