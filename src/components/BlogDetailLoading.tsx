import Navbar from "./Navbar";

const BlogDetailLoading = () => (
  <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
    <Navbar />
    <div className="wh-shell py-12">
      <div className="wh-panel flex h-[420px] items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-y-4 border-[#D5CEA3]" />
      </div>
    </div>
  </div>
);

export default BlogDetailLoading;