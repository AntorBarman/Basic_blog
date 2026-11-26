import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="footer-section" className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-2">PulseBlog</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            React.js, Vite এবং Tailwind CSS দিয়ে তৈরি একটি পূর্ণাঙ্গ ব্লগ প্ল্যাটফর্ম, যেখানে লাইভ API থেকে পোস্ট ও কমেন্ট লোড করা হয়।
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link to="/" className="hover:text-indigo-400 transition">
                Home Page
              </Link>
            </li>
            <li>
              <a href="#posts-section" className="hover:text-indigo-400 transition">
                All Blog Posts
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-3">
            Data Source
          </h4>
          <p className="text-sm text-slate-400">
            Powered by <span className="text-indigo-400 font-medium">JSONPlaceholder REST API</span>.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} PulseBlog. All rights reserved.
      </div>
    </footer>
  );
}