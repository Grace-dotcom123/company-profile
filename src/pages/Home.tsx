import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import BlogCard from "../components/BlogCard";
import BlogCardSkeleton from "../components/BlogCardSkeleton";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { axiosInstance } from "../lib/axios";
import { useAuth } from "../stores/useAuth";
import type { Blog } from "../types/blogs";

function Home() {
  const { user } = useAuth();

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isPending, setIsPending] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
      <Navbar />

      <main className="wh-shell py-6 sm:py-8 md:py-12">
        <section className="wh-panel overflow-hidden">
          <div className="grid gap-8 px-5 py-6 sm:px-6 sm:py-8 md:gap-10 md:px-10 md:py-12 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="flex flex-col justify-center">
              <p className="wh-section-label mb-3 sm:mb-4">
                A sanctuary for slow wellness
              </p>

              <h1 className="wh-serif max-w-xl text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                A quiet sanctuary for rest, beauty, and renewal.
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#E5E5CB]/72 sm:text-base sm:leading-8">
                Willow Haven invites you into a slower rhythm of living through
                calming rituals, intentional care, and spaces designed to restore
                the body, mind, and spirit.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/about" className="wh-btn-primary w-full sm:w-auto">
                  Discover Our Space
                </Link>

                <Link to="/services" className="wh-btn-secondary w-full sm:w-auto">
                  Explore Rituals
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:gap-5 md:grid-cols-[0.72fr_1fr]">
              <div className="overflow-hidden rounded-[24px] border border-[#D5CEA3]/15">
                <img
                  src="https://plus.unsplash.com/premium_photo-1712935716699-ac9f371effd9?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Willow Haven portrait"
                  className="h-[260px] w-full object-cover sm:h-[320px] md:h-full md:min-h-[290px]"
                />
              </div>

              <div className="relative overflow-hidden rounded-[24px] border border-[#D5CEA3]/15">
                <img
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1399&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Willow Haven ambiance"
                  className="h-[260px] w-full object-cover opacity-82 sm:h-[320px] md:h-full md:min-h-[290px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-[#1A120B]/20 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section className="wh-divider mt-6 px-5 py-6 text-center sm:mt-8 sm:px-6 sm:py-8 md:px-16">
          <p className="wh-serif mx-auto max-w-4xl text-xl leading-relaxed sm:text-2xl md:text-4xl">
            A gentle escape inspired by stillness, nature, and intentional care.
          </p>
        </section>

        <section className="mt-6 wh-panel px-5 py-8 sm:mt-8 sm:px-6 sm:py-10 md:px-10">
          <div className="mb-8 text-center">
            <p className="wh-section-label">Our Rituals</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              {
                title: "Arrival & Unwinding",
                text: "Begin with a quiet pause. This first moment is designed to help you slow down, settle into the space, and leave the outside world behind.",
                image:
                  "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=80",
              },
              {
                title: "Personalized Care",
                text: "Each experience is thoughtfully shaped to support your need for rest, clarity, balance, and gentle renewal.",
                image:
                  "https://plus.unsplash.com/premium_photo-1712935716699-ac9f371effd9?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                title: "Restore & Return",
                text: "Leave feeling lighter, softer, and more grounded, carrying the calm of Willow Haven back into your daily rhythm.",
                image:
                  "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=920&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
            ].map((item, index) => (
              <article key={index} className="wh-card">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-56 w-full object-cover sm:h-64"
                />
                <div className="p-5 sm:p-6 text-center">
                  <h2 className="wh-serif text-xl sm:text-2xl text-[#E5E5CB]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#E5E5CB]/72">
                    {item.text}
                  </p>
                  <Link
                    to="/services"
                    className="mt-5 inline-flex wh-btn-secondary text-xs uppercase tracking-[0.2em]"
                  >
                    Discover More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
          <div className="wh-panel flex flex-col justify-center px-5 py-8 sm:px-6 sm:py-10 md:px-10">
            <p className="wh-section-label mb-3">About Willow Haven</p>
            <h2 className="wh-serif text-2xl leading-tight sm:text-3xl md:text-5xl">
              A sanctuary shaped by stillness, warmth, and natural beauty.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#E5E5CB]/72 sm:text-base sm:leading-8">
              Willow Haven was created as a serene retreat for those seeking rest,
              reflection, and meaningful renewal. Every detail is designed to evoke
              softness, presence, and a deeper sense of calm.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex w-full sm:w-fit wh-btn-secondary text-xs uppercase tracking-[0.2em]"
            >
              Our Story
            </Link>
          </div>

          <div className="overflow-hidden rounded-[30px] border border-[#D5CEA3]/15">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
              alt="Willow Haven atmosphere"
              className="h-[280px] w-full object-cover sm:h-[360px] lg:h-full lg:min-h-[390px]"
            />
          </div>
        </section>

        <section id="journal" className="mt-8 sm:mt-10">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="wh-section-label">Sanctuary Journal</p>
              <h2 className="wh-serif text-2xl sm:text-3xl md:text-5xl">
                Stories, Rituals, and Reflections
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/blogs" className="wh-btn-secondary w-full sm:w-auto">
                View Journal
              </Link>

              {!!user && (
                <Link to="/create" className="wh-btn-primary w-full sm:w-auto">
                  Write for the Journal
                </Link>
              )}
            </div>
          </div>

          {error && (
            <div className="mb-6 rounded-[22px] border border-red-400/20 bg-red-500/10 px-5 py-4 text-red-200">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <p>{error}</p>
                <button onClick={getBlogs} className="wh-btn-secondary w-full sm:w-auto">
                  Retry
                </button>
              </div>
            </div>
          )}

          {isPending ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
              <BlogCardSkeleton />
              <BlogCardSkeleton />
              <BlogCardSkeleton />
            </div>
          ) : (
            <>
              {blogs.length === 0 && !error && (
                <div className="wh-panel px-5 py-14 text-center sm:px-6 sm:py-16">
                  <h3 className="wh-serif text-2xl sm:text-3xl">No journal entries yet</h3>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#E5E5CB]/72">
                    The sanctuary journal is waiting for its first reflection.
                  </p>

                  {!!user && (
                    <Link
                      to="/create"
                      className="mt-6 inline-flex items-center gap-2 wh-btn-primary w-full sm:w-auto"
                    >
                      <span>Write Your First Entry</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              )}

              {blogs.length > 0 && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                  {blogs.map((blog) => (
                    <BlogCard key={blog.objectId} blog={blog} />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;