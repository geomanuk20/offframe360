import { useEffect, useState } from 'react';
import { Clock, X } from 'lucide-react';
import api from '../services/api';

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    api.get('/public/blogs').then((res) => setBlogs(res.data)).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D5FA38]">
        OFFFRAME360 Journal
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-6xl">
        Creative &amp; Growth Insights
      </h1>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {blogs.map((post) => (
          <article
            key={post._id}
            onClick={() => setActive(post)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#252525]/40 transition hover:border-[#D5FA38]/50"
          >
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-semibold text-[#D5FA38]">{post.category}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {post.readTime}
                </span>
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-white group-hover:text-[#D5FA38]">
                {post.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{post.excerpt}</p>
              <p className="mt-4 text-[11px] font-medium text-zinc-500">By {post.author}</p>
            </div>
          </article>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#101010] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#D5FA38]">{active.category}</span>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">{active.title}</h2>
                <p className="mt-1 text-xs text-zinc-400">
                  By {active.author} • {active.readTime}
                </p>
              </div>
              <button
                onClick={() => setActive(null)}
                className="rounded-lg bg-[#252525] p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={active.coverImage}
              alt={active.title}
              className="mt-5 h-56 w-full rounded-xl object-cover"
            />
            <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
              {active.content}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
