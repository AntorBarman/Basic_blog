import { useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogCard from '../components/BlogCard';
import SkeletonCard from '../components/SkeletonCard';
import { getAllCategories, getCategoryByPostId } from '../utils/blogHelpers';

const POSTS_PER_PAGE = 9;

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) {
        throw new Error('API থেকে ব্লগ পোস্ট লোড করা সম্ভব হয়নি।');
      }
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err.message || 'অপ্রত্যাশিত ত্রুটি ঘটেছে!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    setVisibleCount(POSTS_PER_PAGE);
  }, [searchQuery, selectedCategory]);

  const categories = useMemo(() => getAllCategories(), []);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || getCategoryByPostId(post.id) === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full mb-4">
              Module 18 • React + Vite + Tailwind CSS
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Explore Articles, Ideas & Technical Guides
            </h1>
            <p className="text-indigo-100 text-base sm:text-lg leading-relaxed mb-6">
              JSONPlaceholder API থেকে সংগৃহীত ব্লগ পোস্টগুলো ক্যাটাগরি বা সার্চ দিয়ে ফিল্টার করুন এবং যেকোনো পোস্টের বিস্তারিত পড়ুন।
            </p>
            <div className="flex flex-wrap gap-6 text-sm text-indigo-100">
              <div>
                <span className="font-bold text-white text-lg">{posts.length}</span> Total Articles
              </div>
              <div>
                <span className="font-bold text-white text-lg">{categories.length - 1}</span> Topics
              </div>
              <div>
                <span className="font-bold text-white text-lg">100%</span> Responsive UI
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="posts-section" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Filter Pills & Result Count */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-800">{displayedPosts.length}</span> of{' '}
            <span className="font-semibold text-slate-800">{filteredPosts.length}</span> posts
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="max-w-lg mx-auto my-12 bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <h2 className="text-xl font-bold text-red-800 mb-2">ডাটা লোড করতে সমস্যা হয়েছে</h2>
            <p className="text-sm text-red-600 mb-5">{error}</p>
            <button
              type="button"
              onClick={fetchPosts}
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty Search / Filter State */}
        {!loading && !error && filteredPosts.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
            <h3 className="text-lg font-bold text-slate-800 mb-2">কোনো ব্লগ পোস্ট পাওয়া যায়নি</h3>
            <p className="text-sm text-slate-500 mb-5">
              অন্য কোনো কিওয়ার্ড দিয়ে সার্চ করুন অথবা ফিল্টার রিসেট করুন।
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Posts Grid */}
        {!loading && !error && displayedPosts.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>

            {/* Load More Button */}
            {visibleCount < filteredPosts.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + POSTS_PER_PAGE)}
                  className="bg-white hover:bg-slate-100 text-slate-800 font-semibold text-sm px-6 py-3 rounded-xl border border-slate-300 shadow-sm transition cursor-pointer"
                >
                  Load More Posts ({filteredPosts.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}