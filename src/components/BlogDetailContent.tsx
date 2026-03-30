interface BlogDetailContentProps {
  description: string;
  content: string;
}

const BlogDetailContent = ({
  description,
  content,
}: BlogDetailContentProps) => (
  <>
    <div className="mb-8 border-t border-[#D5CEA3]/12 pt-8">
      <p className="wh-serif text-2xl leading-relaxed text-[#E5E5CB] md:text-3xl">
        {description}
      </p>
    </div>

    <div className="text-base leading-9 text-[#E5E5CB]/78 whitespace-pre-line">
      {content}
    </div>
  </>
);

export default BlogDetailContent;