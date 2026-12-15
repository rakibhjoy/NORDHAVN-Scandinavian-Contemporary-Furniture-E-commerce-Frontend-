import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatDate } from '../../utils/formatters';
import SafeImage from '../../components/common/SafeImage';

export function BlogListPage() {
  const { blogPosts } = useStore();

  return (
    <div className="container-editorial py-12 pb-24">
      <div className="max-w-2xl mb-12">
        <p className="eyebrow mb-2">The Nordhavn Journal</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-secondary">
          Interior Design & Craft Stories
        </h1>
        <p className="text-sm sm:text-base text-muted mt-3">
          Essays on Scandinavian architecture, sustainable timber joinery, and quiet spatial proportions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            className="group bg-white border border-border overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden bg-primary">
              <SafeImage
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-accent font-semibold mb-2">
                  {post.category} · {post.readTime}
                </p>
                <h2 className="font-serif text-2xl text-secondary group-hover:text-accent transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-muted mt-3">{post.excerpt}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/70 flex items-center justify-between text-xs text-muted">
                <span>{post.author} · {formatDate(post.date)}</span>
                <ArrowRight className="w-4 h-4 text-accent" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams();
  const { blogPosts } = useStore();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container-editorial py-20 text-center max-w-xl">
        <p className="eyebrow mb-2">404 · Journal</p>
        <h1 className="font-serif text-3xl text-secondary">Article Not Found</h1>
        <Link to="/blog" className="btn-primary mt-6 text-xs uppercase tracking-widest">
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <article className="container-editorial py-12 pb-24 max-w-4xl">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted hover:text-secondary mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Journal
      </Link>

      <p className="eyebrow mb-2">{post.category} · {post.readTime}</p>
      <h1 className="font-serif text-3xl sm:text-5xl text-secondary leading-tight">{post.title}</h1>
      <p className="text-sm text-muted mt-4">
        By {post.author} · Published {formatDate(post.date)}
      </p>

      <div className="aspect-[16/9] overflow-hidden bg-white border border-border my-8">
        <SafeImage src={post.image} alt={post.title} className="w-full h-full object-cover" />
      </div>

      <div className="bg-white border border-border p-8 sm:p-12 space-y-6 text-base leading-relaxed text-ink/90">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  );
}

