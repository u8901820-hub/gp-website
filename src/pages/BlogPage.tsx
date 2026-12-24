import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

const PAGE_SIZE = 6;

export const BlogPage: React.FC = () => {
  const { blogs, blogCategories, clinicSettings } = useClinicData();
  const [selectedCat, setSelectedCat] = useState('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const cats = useMemo(
    () => ['All', ...Array.from(new Set([...blogCategories.map((c) => c.name), ...blogs.map((b) => b.category)]))],
    [blogCategories, blogs]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter(
      (b) =>
        (selectedCat === 'All' || b.category === selectedCat) &&
        (!q ||
          b.title.toLowerCase().includes(q) ||
          b.shortDescription.toLowerCase().includes(q) ||
          b.tags?.some((t) => t.toLowerCase().includes(q)))
    );
  }, [blogs, selectedCat, query]);

  const featured = useMemo(() => filtered.find((b) => b.featured) || filtered[0], [filtered]);
  const listPosts = useMemo(
    () => (query || selectedCat !== 'All' ? filtered : filtered.filter((b) => b.id !== featured?.id)),
    [filtered, featured, query, selectedCat]
  );

  const totalPages = Math.max(1, Math.ceil(listPosts.length / PAGE_SIZE));
  const paged = listPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <SeoHead
        title={`Physiotherapy Blog & Patient Education | ${clinicSettings.clinicName}`}
        description="Read evidence-informed physiotherapy guides on back pain, posture, sports injury recovery, and rehabilitation."
      />

      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Blog & Resources</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#00285E] tracking-tight mb-4">
            Practical guides for healthier movement
          </h1>
          <p className="text-base text-[#475569] max-w-2xl">
            Articles written by our physiotherapy team to help you understand pain, posture, and rehabilitation clearly.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-1 p-1 bg-[#F4F7FB] rounded-xl border border-[#E2E8F0]">
            {cats.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCat(cat);
                  setPage(1);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCat === cat ? 'bg-white text-[#00285E] shadow-xs' : 'text-[#475569] hover:text-[#00285E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
            />
          </div>
        </div>

        {/* Featured Post */}
        {featured && !query && selectedCat === 'All' && (
          <Link
            to={`/blog/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 border border-[#E2E8F0] rounded-2xl overflow-hidden bg-white hover:border-[#00285E]/40 transition-colors mb-12"
          >
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#E7EEF7] overflow-hidden">
              <SafeImage
                src={featured.featuredImage}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#EA5800] mb-3">
                Featured · {featured.category} · {featured.readingTime}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#00285E] group-hover:text-[#FF6B00] transition-colors mb-4">
                {featured.title}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                {featured.shortDescription}
              </p>
              <div className="flex items-center justify-between pt-5 border-t border-[#F1F5F9] text-sm">
                <span className="text-[#64748B]">
                  {featured.author} · {featured.publishDate}
                </span>
                <span className="font-semibold text-[#00285E] inline-flex items-center gap-1">
                  Read article <ArrowRight className="w-4 h-4 text-[#FF6B00]" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {paged.length === 0 && !featured ? (
          <div className="py-16 text-center bg-[#F4F7FB] rounded-2xl border border-[#E2E8F0]">
            <p className="text-base font-semibold text-[#00285E]">No articles match your filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {paged.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group flex flex-col bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden hover:border-[#00285E]/40 transition-colors"
              >
                <div className="aspect-[16/10] bg-[#E7EEF7] overflow-hidden">
                  <SafeImage
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs text-[#64748B] mb-2">
                      {post.category} · {post.readingTime}
                    </p>
                    <h3 className="text-lg font-bold text-[#00285E] group-hover:text-[#FF6B00] transition-colors mb-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed">
                      {post.shortDescription}
                    </p>
                  </div>
                  <p className="text-xs text-[#64748B] mt-5 pt-4 border-t border-[#F1F5F9]">
                    {post.author} · {post.publishDate}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx + 1)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold tabular-nums transition-colors ${
                  page === idx + 1
                    ? 'bg-[#00285E] text-white'
                    : 'bg-[#F4F7FB] text-[#334155] hover:bg-[#E7EEF7]'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { blogs, clinicSettings } = useClinicData();
  const post = blogs.find((b) => b.slug === slug);
  const related = blogs.filter((b) => b.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#00285E] mb-3">Article not found</h1>
        <Link to="/blog" className="px-5 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold">
          Back to Blog
        </Link>
      </div>
    );
  }

  // Strip potentially unsafe script tags before rendering CMS-authored HTML
  const sanitizedHtml = (post.content || '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/javascript:/gi, '');

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription || post.shortDescription,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.publishDate,
    publisher: { '@type': 'Organization', name: clinicSettings.clinicName },
  };

  return (
    <>
      <SeoHead
        title={post.seoTitle || `${post.title} | ${clinicSettings.clinicName}`}
        description={post.seoDescription || post.shortDescription}
        canonical={post.canonicalUrl}
        ogImage={post.featuredImage}
        schema={articleSchema}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-[#475569] hover:text-[#00285E] mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
        <p className="text-sm text-[#EA5800] font-semibold mb-2">
          {post.category} · {post.readingTime}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#00285E] leading-tight tracking-tight mb-4">
          {post.title}
        </h1>
        <p className="text-sm text-[#64748B] mb-8">
          By <span className="font-semibold text-[#00285E]">{post.author}</span>
          {post.authorRole ? ` (${post.authorRole})` : ''} · Published {post.publishDate}
        </p>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2E8F0] mb-10 bg-[#E7EEF7]">
          <SafeImage src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
        </div>

        <div
          className="clinical-prose text-base"
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />

        {post.tags?.length > 0 && (
          <div className="mt-10 pt-6 border-t border-[#E2E8F0] text-xs text-[#64748B]">
            Topics: {post.tags.join(' · ')}
          </div>
        )}

        <div className="mt-10 p-8 rounded-2xl bg-[#00285E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold mb-1">Questions about your symptoms?</h2>
            <p className="text-sm text-white/80">Schedule a one-on-one evaluation with our physiotherapy team.</p>
          </div>
          <Link
            to="/book-appointment"
            className="px-6 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Book Appointment
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-16 pt-10 border-t border-[#E2E8F0]">
            <h2 className="text-2xl font-bold text-[#00285E] mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/blog/${r.slug}`}
                  className="p-5 rounded-xl border border-[#E2E8F0] hover:border-[#00285E]/40 transition-colors"
                >
                  <p className="text-xs text-[#EA5800] mb-1">{r.category}</p>
                  <h3 className="text-base font-bold text-[#00285E] mb-2 leading-snug">{r.title}</h3>
                  <p className="text-xs text-[#64748B]">{r.publishDate} · {r.readingTime}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
};
