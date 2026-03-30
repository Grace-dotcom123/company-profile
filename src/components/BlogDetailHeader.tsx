import { Calendar, User } from "lucide-react";
import { formatDate } from "../utils/formatter";

interface BlogDetailHeaderProps {
  title: string;
  author: string;
  created: number;
}

const BlogDetailHeader = ({
  title,
  author,
  created,
}: BlogDetailHeaderProps) => (
  <>
    <p className="mb-4 text-xs uppercase tracking-[0.32em] text-[#D5CEA3]/68">
      Willow Haven Journal
    </p>

    <h1 className="wh-serif mb-5 text-4xl leading-tight text-[#E5E5CB] md:text-5xl">
      {title}
    </h1>

    <div className="mb-8 flex flex-wrap items-center gap-5 text-sm uppercase tracking-[0.16em] text-[#D5CEA3]/72">
      <div className="flex items-center gap-2">
        <User className="h-4 w-4" />
        <span>{author}</span>
      </div>

      <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4" />
        <span>{formatDate(created)}</span>
      </div>
    </div>
  </>
);

export default BlogDetailHeader;