import type { HeroTypes } from "../../types/types";

function HeroCard({ icon, title, description }: HeroTypes) {
  return (
    <li className="flex items-center gap-x-6">
      <div className="flex bg-white shadow-sm justify-center items-center p-4 rounded-2xl">
        <span className="text-blue-700 text-xl">{icon}</span>
      </div>

      <div>
        <span className="text-sm font-vazirBold text-zinc-700">{title}</span>
        <p className="text-xs text-gray-500 mt-1.5 leading-6">{description}</p>
      </div>
    </li>
  );
}

export default HeroCard;
