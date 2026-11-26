import { Link } from 'react-router-dom';
import { getCategoryByPostId, getReadingTime } from '../utils/blogHelpers';

export default function BlogCard({ post }) {
  const category = getCategoryByPostId(post.id);
  const readTime = getReadingTime(post.body);

  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden">
      <div className="p-6">
        {/* Top Meta */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
            {category}
          </span>
          <span className="text-xs text-slate-500 font-medium">{readTime}</span>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-slate-900 mb-2.5 line-clamp-2 capitalize leading-snug">
          {post.title}
        </h2>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
          {post.body}
        </p>
      </div>

      {/* Bottom Bar */}
      <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs text-slate-500">
          Author #{post.userId} • Post #{post.id}
        </span>
        <Link
          to={`/posts/${post.id}`}
          className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
        >
          Details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}