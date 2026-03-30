import { useEffect, useMemo, useState } from "react";
import BlogCard from "../components/BlogCard";
import BlogCardSkeleton from "../components/BlogCardSkeleton";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { axiosInstance } from "../lib/axios";
import type { Blog } from "../types/blogs";

function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isPending, setIsPending] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const getBlogs = async () => {
    try {
      const response = await axiosInstance.get<Blog[]>("/data/Blogs");
      setBlogs(response.data);
      setError(null);
    } catch (error) {
      console.error("Failed to fetch blogs:", error);
      setError("Failed to load journal entries. Please try again later.");
    } finally {
      setIsPending(false);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);

  const filteredBlogs = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return blogs;

    return blogs.filter((blog) =>
      [blog.title, blog.description, blog.author]
        .join(" ")
        .toLowerCase()
        .includes(keyword),
    );
  }, [blogs, search]);

  return (
    <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
      <Navbar />

      <main className="wh-shell py-10 md:py-12">
        <section className="wh-panel px-6 py-10 md:px-10 md:py-12">
          <p className="wh-section-label mb-4 text-center">Sanctuary Journal</p>
          <h1 className="wh-serif text-center text-4xl leading-tight md:text-6xl">
            Notes from Willow Haven
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-8 text-[#E5E5CB]/72 md:text-base">
            A collection of reflections, rituals, and quiet inspirations for living more gently.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or author..."
              className="wh-input"
            />
          </div>
        </section>

        {error && (
          <div className="mt-8 rounded-[22px] border border-red-400/20 bg-red-500/10 px-6 py-4 text-red-200">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p>{error}</p>
              <button onClick={getBlogs} className="wh-btn-secondary">
                Retry
              </button>
            </div>
          </div>
        )}

        {isPending ? (
          <section className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <BlogCardSkeleton />
            <BlogCardSkeleton />
            <BlogCardSkeleton />
          </section>
        ) : (
          <section className="mt-8">
            {filteredBlogs.length === 0 ? (
              <div className="wh-panel px-6 py-16 text-center">
                <h2 className="wh-serif text-3xl">No matching journal entries</h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#E5E5CB]/72">
                  Try another keyword or write a new reflection for the sanctuary journal.
                </p>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredBlogs.map((blog) => (
                  <BlogCard key={blog.objectId} blog={blog} />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default BlogList;