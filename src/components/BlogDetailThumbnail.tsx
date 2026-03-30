import type { Blog } from "../types/blogs";

interface BlogDetailThumbnailProps {
  blog: Blog;
}

const BlogDetailThumbnail = ({ blog }: BlogDetailThumbnailProps) => {
  if (blog.thumbnail) {
    return (
      <img
        src={blog.thumbnail}
        alt={blog.title}
        className="h-[420px] w-full object-cover"
      />
    );
  }

  const initial = blog.title.charAt(0).toUpperCase();

  return (
    <div className="flex h-[420px] w-full items-center justify-center bg-gradient-to-br from-[#3C2A21] to-[#1A120B]">
      <h2 className="wh-serif text-7xl text-[#D5CEA3]">{initial}</h2>
    </div>
  );
};

export default BlogDetailThumbnail;