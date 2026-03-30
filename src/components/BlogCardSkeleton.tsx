const BlogCardSkeleton = () => (
  <div className="wh-card">
    <div className="h-60 w-full animate-pulse bg-[#5a483d]" />
    <div className="p-6">
      <div className="mb-3 h-8 w-3/4 animate-pulse rounded bg-[#5a483d]" />
      <div className="mb-2 h-4 w-full animate-pulse rounded bg-[#5a483d]" />
      <div className="mb-2 h-4 w-5/6 animate-pulse rounded bg-[#5a483d]" />
      <div className="mb-5 h-4 w-2/3 animate-pulse rounded bg-[#5a483d]" />
      <div className="flex gap-4">
        <div className="h-4 w-20 animate-pulse rounded bg-[#5a483d]" />
        <div className="h-4 w-24 animate-pulse rounded bg-[#5a483d]" />
      </div>
    </div>
  </div>
);

export default BlogCardSkeleton;