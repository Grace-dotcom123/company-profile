import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useNavigate } from "react-router";
import { z } from "zod";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { axiosInstance } from "../lib/axios";
import { useAuth } from "../stores/useAuth";

const createBlogSchema = z.object({
  title: z.string().trim().min(3, { message: "Title must be at least 3 characters" }),
  description: z
    .string()
    .trim()
    .min(10, { message: "Description must be at least 10 characters" }),
  tags: z.string().trim().optional(),
  content: z.string().trim().min(30, { message: "Content must be at least 30 characters" }),
});

type CreateBlogFormData = z.infer<typeof createBlogSchema>;

function CreateBlog() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isPending, setIsPending] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<CreateBlogFormData>({
    resolver: zodResolver(createBlogSchema),
    defaultValues: {
      title: "",
      description: "",
      tags: "",
      content: "",
    },
  });

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const uploadThumbnail = async (file: File) => {
    const safeFileName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const formData = new FormData();
    formData.append("upload", file);

    const response = await axiosInstance.post(
      `/files/blog-thumbnails/${safeFileName}?overwrite=false`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          "user-token": user.userToken,
        },
      },
    );

    return response.data.fileURL as string;
  };

  const onSubmit = async (data: CreateBlogFormData) => {
    setIsPending(true);

    try {
      let thumbnailUrl: string | null = null;

      if (thumbnailFile) {
        thumbnailUrl = await uploadThumbnail(thumbnailFile);
      }

      await axiosInstance.post(
        "/data/Blogs",
        {
          title: data.title.trim(),
          description: data.description.trim(),
          tags: data.tags?.trim() || null,
          content: data.content.trim(),
          author: user.name,
          thumbnail: thumbnailUrl,
        },
        {
          headers: {
            "user-token": user.userToken,
          },
        },
      );

      alert("Blog published successfully!");
      navigate("/blogs");
    } catch (error) {
      console.error("CREATE BLOG ERROR:", error);
      setError("root", {
        message: "Failed to publish blog. Please try again.",
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
      <Navbar />

      <div className="wh-shell py-10 md:py-12">
        <div className="wh-panel px-6 py-8 md:px-10 md:py-10">
          <p className="wh-section-label mb-3">Sanctuary Journal</p>

          <h1 className="wh-serif mb-2 text-4xl md:text-5xl">
            Write for the Journal
          </h1>
          <p className="mb-8 max-w-2xl text-[#E5E5CB]/68">
            Share reflections, rituals, wellness inspirations, and stories that embody the spirit of Willow Haven.
          </p>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {errors.root && (
              <div className="rounded-[18px] border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {errors.root.message}
              </div>
            )}

            <div>
              <label htmlFor="title" className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70">
                Title
              </label>
              <input
                type="text"
                id="title"
                className="wh-input"
                placeholder="Enter the title of your journal entry"
                {...register("title")}
              />
              {errors.title && <p className="mt-1 text-sm text-red-300">{errors.title.message}</p>}
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70">
                Description
              </label>
              <textarea
                id="description"
                rows={3}
                className="wh-input resize-none"
                placeholder="Write a short introduction to your reflection or story"
                {...register("description")}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-300">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="author" className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70">
                Author
              </label>
              <input type="text" id="author" className="wh-input" value={user.name} readOnly />
            </div>

            <div>
              <label htmlFor="thumbnail" className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70">
                Thumbnail Image
              </label>
              <input
                type="file"
                id="thumbnail"
                accept="image/*"
                className="wh-input file:mr-4 file:rounded-full file:border-0 file:bg-[#D5CEA3] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#1A120B] hover:file:bg-[#E5E5CB]"
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  setThumbnailFile(file);
                }}
              />
            </div>


            <div>
              <label htmlFor="tags" className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70">
                Tags
              </label>
              <input
                type="text"
                id="tags"
                className="wh-input"
                placeholder="Example: mindfulness, ritual, renewal"
                {...register("tags")}
              />
              <p className="mt-1 text-xs text-[#E5E5CB]/50">Separate tags with commas</p>
            </div>

            <div>
              <label htmlFor="content" className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70">
                Content
              </label>
              <textarea
                id="content"
                rows={12}
                className="wh-input resize-none"
                placeholder="Write your journal content here..."
                {...register("content")}
              />
              {errors.content && <p className="mt-1 text-sm text-red-300">{errors.content.message}</p>}
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="submit"
                disabled={isPending}
                className="wh-btn-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "Publishing..." : "Publish Entry"}
              </button>

              <button type="button" onClick={() => navigate("/blogs")} className="wh-btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default CreateBlog;