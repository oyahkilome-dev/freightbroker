import { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BlogCategoryFilter,
} from '../data/blogPageData';

interface BlogPageProps {
  onNavigateHome: () => void;
}

export default function BlogPage({ onNavigateHome }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<BlogCategoryFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const visibleArticles =
    activeCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === activeCategory);

  return (
    <div className="bg-white text-slate-900">
      {/* 1. BLOG PAGE BANNER */}
      <section
        aria-labelledby="blog-page-hero-heading"
        className="relative overflow-hidden bg-[#0B173D] text-white"
      >
        <img
          src="/assets/freightbroker/breadcrumb-bg.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08122E]/92 via-[#0E1E4E]/86 to-[#0B173D]/82"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                >
                  Home
                </button>
              </li>
              <li aria-hidden="true" className="text-slate-400">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-amber-400 font-semibold">
                Blog
              </li>
            </ol>
          </nav>

          <h1
            id="blog-page-hero-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
          >
            Latest News &amp;{' '}
            <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#F59E0B] bg-clip-text text-transparent">
              Insights
            </span>
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Stay informed with the latest logistics news, shipping advice and industry insights.
          </p>
        </div>
      </section>

      {/* 2. BLOG ARTICLES LISTING */}
      <section
        aria-labelledby="blog-articles-heading"
        className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header & Interactive Category Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#2563EB] mb-2">
                Insight and Trends
              </p>
              <h2
                id="blog-articles-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              >
                Freightbroker Articles
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter articles by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white border border-slate-200"
            >
              {BLOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {visibleArticles.map((article) => (
              <article
                key={article.postId}
                className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm transition-all duration-200 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/70"
              >
                {/* Featured Image */}
                <a
                  href={article.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-[16/10] w-full overflow-hidden bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                  aria-label={`Read ${article.title}`}
                >
                  {!failedImages[article.postId] ? (
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [article.postId]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0E1E4E] to-[#1D4ED8] flex items-center justify-center p-4 text-center text-white text-sm font-semibold">
                      {article.category}
                    </div>
                  )}
                </a>

                {/* Card Content */}
                <div className="flex flex-col flex-1 p-6 sm:p-7">
                  {/* Category + Clean Unboxed Metadata */}
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    {article.category}
                  </p>

                  <h3 className="mt-2.5 text-lg sm:text-xl font-bold text-slate-900 leading-snug tracking-tight group-hover:text-[#2563EB] transition-colors">
                    <a
                      href={article.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-visible:outline-none focus-visible:underline"
                    >
                      {article.title}
                    </a>
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                    <span>by {article.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.comments}</span>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {article.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="pt-5 border-t border-slate-100">
                      <a
                        href={article.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#D97706] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                      >
                        <span>Read More</span>
                        <span className="sr-only">: {article.title}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
