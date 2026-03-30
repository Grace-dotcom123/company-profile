import { ArrowRight, Calendar, User } from "lucide-react";
import { Link } from "react-router";
import type { Blog } from "../types/blogs";
import { formatDate } from "../utils/formatter";
import ThumbnailPlaceholder from "./ThumbnailPlaceholder";

interface BlogCardProps {
  blog: Blog;
}

const BlogCard = ({ blog }: BlogCardProps) => (
  <article className="wh-card">
    <div className="relative">
      {blog.thumbnail ? (
        <img
          src={blog.thumbnail}
          alt={blog.title}
          className="h-60 w-full object-cover"
        />
      ) : (
        <ThumbnailPlaceholder title={blog.title} />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-[#1A120B]/15 to-transparent" />
    </div>

    <div className="p-6">
      <h2 className="wh-serif wh-line-clamp-2 mb-3 text-2xl leading-tight text-[#E5E5CB]">
        {blog.title}
      </h2>

      <p className="wh-line-clamp-3 mb-4 text-sm leading-7 text-[#E5E5CB]/72">
        {blog.description}
      </p>

      {blog.tags && (
        <div className="mb-4 flex flex-wrap gap-2">
          {blog.tags.split(",").map((tag, index) => (
            <span
              key={index}
              className="rounded-full border border-[#D5CEA3]/20 px-3 py-1 text-xs text-[#D5CEA3]"
            >
              {tag.trim()}
            </span>
          ))}
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#D5CEA3]/68">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4" />
          <span>{blog.author}</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(blog.created)}</span>
        </div>
      </div>

      <Link
        to={`/blogs/${blog.objectId}`}
        className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#D5CEA3] transition hover:text-[#E5E5CB]"
      >
        <span>Read Journal</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </article>
);

export default BlogCard;