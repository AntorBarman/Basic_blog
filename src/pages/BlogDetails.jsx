import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getCategoryByPostId, getReadingTime } from '../utils/blogHelpers';

export default function BlogDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentEmail, setNewCommentEmail] = useState('');
  const [newCommentBody, setNewCommentBody] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        const [postRes, commentsRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/posts/${id}`),
          fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`),
        ]);

        if (!postRes.ok) {
          throw new Error('নির্দিষ্ট ব্লগ পোস্টটি খুঁজে পাওয়া যায়নি।');
        }

        const postData = await postRes.json();
        const commentsData = commentsRes.ok ? await commentsRes.json() : [];

        setPost(postData);
        setComments(commentsData);
      } catch (err) {
        setError(err.message || 'বিস্তারিত তথ্য লোড করতে সমস্যা হয়েছে।');
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [id]);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentBody.trim()) return;

    const added = {
      id: Date.now(),
      name: newCommentName.trim(),
      email: newCommentEmail.trim() || 'reader@example.com',
      body: newCommentBody.trim(),
    };

    setComments((prev) => [added, ...prev]);
    setNewCommentName('');
    setNewCommentEmail('');
    setNewCommentBody('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 mb-6"
        >
          <span>←</span> Back to All Blog Posts
        </Link>

        {loading && (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 animate-pulse space-y-4">
            <div className="h-5 w-32 bg-slate-200 rounded"></div>
            <div className="h-9 w-3/4 bg-slate-200 rounded"></div>
            <div className="h-4 w-full bg-slate-200 rounded"></div>
            <div className="h-4 w-full bg-slate-200 rounded"></div>
            <div className="h-4 w-2/3 bg-slate-200 rounded"></div>
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <h2 className="text-xl font-bold text-red-800 mb-2">Error</h2>
            <p className="text-sm text-red-600 mb-4">{error}</p>
            <Link
              to="/"
              className="inline-block bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg"
            >
              Go Home
            </Link>
          </div>
        )}

        {!loading && !error && post && (
          <>
            <article className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 mb-10">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                  {getCategoryByPostId(post.id)}
                </span>
                <span className="text-xs text-slate-500">{getReadingTime(post.body)}</span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-500">Author ID: {post.userId}</span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-500">Post #{post.id}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 capitalize leading-tight mb-6">
                {post.title}
              </h1>

              <div className="prose max-w-none text-slate-700 text-base sm:text-lg leading-relaxed space-y-4 border-t border-slate-100 pt-6">
                <p>{post.body}</p>
                <p className="text-slate-600 text-sm sm:text-base">
                  এই আর্টিকেলটি REST API থেকে প্রাপ্ত মূল ডেটার ভিত্তিতে রেন্ডার করা হয়েছে। নিচে এই পোস্টের পাঠকদের মন্তব্য ও নতুন মন্তব্য যোগ করার সেকশন রয়েছে।
                </p>
              </div>
            </article>

            {/* Comments Section */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Reader Comments ({comments.length})
              </h2>

              {/* Add Comment Form */}
              <form onSubmit={handleAddComment} className="mb-8 p-5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-4">
                <h3 className="text-sm font-semibold text-slate-800">Leave a Comment</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={newCommentName}
                    onChange={(e) => setNewCommentName(e.target.value)}
                    placeholder="Your Name"
                    className="bg-white border border-slate-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="email"
                    value={newCommentEmail}
                    onChange={(e) => setNewCommentEmail(e.target.value)}
                    placeholder="Your Email (optional)"
                    className="bg-white border border-slate-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <textarea
                  rows="3"
                  required
                  value={newCommentBody}
                  onChange={(e) => setNewCommentBody(e.target.value)}
                  placeholder="Write your thoughts..."
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition cursor-pointer"
                >
                  Post Comment
                </button>
              </form>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-4 rounded-xl border border-slate-100 bg-slate-50/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-semibold text-sm text-slate-900 capitalize">
                        {comment.name}
                      </span>
                      <span className="text-xs text-slate-500">{comment.email}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{comment.body}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}