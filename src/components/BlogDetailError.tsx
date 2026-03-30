import { useCallback } from "react";
import BackNavigation from "./BackNavigation";
import Navbar from "./Navbar";

interface BlogDetailErrorProps {
  error: string;
  onRetry: () => void;
}

const BlogDetailError = ({ error, onRetry }: BlogDetailErrorProps) => {
  const handleRetry = useCallback(() => {
    onRetry();
  }, [onRetry]);

  return (
    <div className="min-h-screen bg-[#1A120B] text-[#E5E5CB]">
      <Navbar />
      <div className="wh-shell py-12">
        <div className="wh-panel mb-6 border border-red-400/20 bg-red-500/10 px-6 py-6 text-red-200">
          <p className="mb-4">{error}</p>
          <button onClick={handleRetry} className="wh-btn-secondary">
            Retry
          </button>
        </div>
        <BackNavigation />
      </div>
    </div>
  );
};

export default BlogDetailError;