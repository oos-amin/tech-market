import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

type SectionHeaderType = {
  title: string;
  description: string;
  link: string;
};

function HeadingSection({ title, description, link }: SectionHeaderType) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex flex-col gap-y-2">
        <h2 className="font-vazirBold text-2xl text-zinc-800">{title}</h2>
        <span className="text-gray-500 text-sm">{description}</span>
      </div>

      <Link to={link} className="flex items-center gap-x-2 text-blue-700 font-vazirMedium text-sm">
        <span>همه محصولات</span>
        <FaArrowLeft size={12} />
      </Link>
    </div>
  );
}

export default HeadingSection;
