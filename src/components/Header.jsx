import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-white border-b border-[#e8d9c8] sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-6 h-[70px] flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-heading text-2xl font-bold text-[#c8522a] hover:opacity-85 transition-opacity"
        >
          <span>🍽</span>
          <span>Wasfati</span>
          <span className="text-base text-[#6b5744] font-normal italic">
            .ma
          </span>
        </Link>
        <nav className="flex gap-2">
          <Link
            to="/"
            className="px-4 py-2 rounded-full text-sm font-medium text-[#6b5744] hover:bg-[#f7f0e6] hover:text-[#c8522a] transition-all"
          >
            Accueil
          </Link>
          <Link
            to="/"
            className="px-4 py-2 rounded-full text-sm font-medium text-[#6b5744] hover:bg-[#f7f0e6] hover:text-[#c8522a] transition-all"
          >
            Recettes
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
