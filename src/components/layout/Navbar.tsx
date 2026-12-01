import { NavLink } from "react-router-dom";
import { navLinks } from "../../data/static/navLinks";

function Navbar() {
  const getLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-vazirMedium text-zinc-600 hover:bg-gray-200 active:bg-gray-300 p-2 text-sm rounded-xl transition-all duration-250 ${
      isActive ? "bg-zinc-100 text-gray-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-600"
    }`;

  return (
    <nav className="container mb-1.5">
      <ul className="flex items-center py-3.5 gap-x-2">
        {navLinks.map((item) => (
          <li key={item.id}>
            <NavLink to={item.to} className={getLinkClass}>
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
