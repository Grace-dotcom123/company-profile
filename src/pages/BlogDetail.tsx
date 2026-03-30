import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import BackNavigation from "../components/BackNavigation";
import BlogDetailContent from "../components/BlogDetailContent";
import BlogDetailError from "../components/BlogDetailError";
import BlogDetailHeader from "../components/BlogDetailHeader";
import BlogDetailLoading from "../components/BlogDetailLoading";
import BlogDetailNotFound from "../components/BlogDetailNotFound";
import BlogDetailThumbnail from "../components/BlogDetailThumbnail";
import Navbar from "../components/Navbar";
import { axiosInstance } from "../lib/axios";
import type { Blog } from "../types/blogs";

function BlogDetail() {
  const { objectId } = useParams<{ objectId: string }>();

  const [blog, setBlog] = useState<Blog | null>(null);
  const [isPending, setIsPending] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const getBlog = async (id: string) => {
    try {
      const response = await axiosInstance.get<Blog>(`/data/Blogs/${id}`);
      setBlog(response.data);
      setError(null);
    } catch (error) {
      console.error("Failed to fetch blog:", error);
      setError("Failed to load blog. Please try again later.");
    } finally {
      setIsPending(false);
    }
  };

  useEffect(() => {
    if (objectId) {
      getBlog(objectId);
    }
  }, [objectId]);

  if (isPending) {
    return <BlogDetailLoading />;
  }

  if (error) {
    return (
      <BlogDetailError
        error={error}
        onRetry={() => objectId && getBlog(objectId)}
      />
    );
  }

  if (!blog) {
    return <BlogDetailNotFound />;
  }

  return (
    <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
      <Navbar />

      <div className="wh-shell py-10 md:py-12">
        <BackNavigation className="mb-8" />

        <article className="wh-panel overflow-hidden">
          <BlogDetailThumbnail blog={blog} />

          <div className="px-6 py-8 md:px-12 md:py-12">
            <BlogDetailHeader
              title={blog.title}
              author={blog.author}
              created={blog.created}
            />

            <BlogDetailContent
              description={blog.description}
              content={blog.content}
            />
          </div>
        </article>

        <div className="mt-8 text-center">
          <Link to="/" className="wh-btn-primary">
            <ArrowLeft className="h-5 w-5" />
            <span>View More Blogs</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BlogDetail;