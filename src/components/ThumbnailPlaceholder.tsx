interface ThumbnailPlaceholderProps {
  title: string;
}

const ThumbnailPlaceholder = ({ title }: ThumbnailPlaceholderProps) => {
  const initial = title.charAt(0).toUpperCase();

  return (
    <div className="flex h-60 w-full items-center justify-center bg-gradient-to-br from-[#3C2A21] to-[#1A120B]">
      <span className="wh-serif text-7xl text-[#D5CEA3]">{initial}</span>
    </div>
  );
};

export default ThumbnailPlaceholder;