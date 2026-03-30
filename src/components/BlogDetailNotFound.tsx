import BackNavigation from "./BackNavigation";
import Navbar from "./Navbar";

const BlogDetailNotFound = () => (
  <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
    <Navbar />
    <div className="wh-shell py-12">
      <div className="wh-panel px-6 py-16 text-center">
        <h1 className="wh-serif mb-4 text-4xl">Blog Not Found</h1>
        <p className="mb-6 text-[#E5E5CB]/72">
          The journal entry you are looking for could not be found.
        </p>
        <BackNavigation />
      </div>
    </div>
  </div>
);

export default BlogDetailNotFound;