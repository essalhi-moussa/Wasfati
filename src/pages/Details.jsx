import { Link, useParams, Navigate, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import data from "../data/data.json";
import { slugify } from "../utils/slugify";

export default function Details() {
  const { slug } = useParams();
  const recettes = data.content;
  const navigate = useNavigate();

  const recette = recettes.find((r) => slugify(r.titre) === slug);

  if (!recette) {
    return <Navigate to="/notfound" />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fdf8f3]">
      <Header />

      <div className="flex-1 max-w-[1200px] mx-auto w-full px-6 py-8 pb-16">
        <div className="flex items-center gap-2.5 mb-8 text-sm text-[#6b5744] flex-wrap">
          <button
            onClick={() => navigate(-1)}
            className="text-[#c8522a] font-medium hover:opacity-75 transition-opacity cursor-pointer bg-transparent border-none font-body text-sm"
          >
            ← Retour
          </button>
          <span className="text-[#e8d9c8]">/</span>
          <span className="text-[#1a1008] font-medium truncate max-w-xs">
            {recette.titre}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start"></div>
        <div className="relative rounded-3xl overflow-hidden shadow-xl">
          <img
            src={recette.imgLink}
            alt={recette.titre}
            className="w-full h-72 sm:h-80 lg:h-[360px] object-cover"
            onError={(e) => {
              e.target.src = "https://placehold.co/600x400?text=Recette";
            }}
          />
          <span className="absolute top-4 right-4 bg-[#c8522a] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
            {recette.categorie}
          </span>
        </div>

        <div className="p-6">
          <div>
            <div className="mb-3">
              <span className="inline-flex items-center gap-2 bg-[#f7f0e6] text-[#c8522a] text-sm font-bold px-5 py-2 rounded-full">
                <span>⏱</span>
                {recette.tempsMinute} min
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl text-[#1a1008] font-bold leading-tight mb-6">
              {recette.titre}
            </h1>

            <div className="w-14 h-1 bg-[#c8522a] rounded mb-7"></div>

            <div className="mt-6 bg-white border border-[#e8d9c8] rounded-2xl p-6 shadow-sm">
              <h2 className="font-heading text-lg font-bold text-[#1a1008] mb-3">
                À propos de cette recette
              </h2>
              <p className="text-[#6b5744] leading-[1.75] text-[0.97rem]">
                {recette.description}
              </p>
            </div>
          </div>

          <div className="mt-6 bg-white border border-[#e8d9c8] rounded-2xl p-6 shadow-sm">
            <h3 className="font-heading text-xl font-bold text-[#1a1008] mb-1">
              🧺 Ingrédients
            </h3>
            <p className="text-xs text-[#6b5744] mb-4">
              {recette.ingredients.length} ingrédients
            </p>
            <ul className="flex flex-col divide-y divide-[#e8d9c8]">
              {recette.ingredients.map((ing, i) => (
                <li
                  key={i}
                  className="flex justify-between items-center py-2.5 text-sm"
                >
                  <span className="text-[#1a1008] font-medium">{ing.nom}</span>
                  <span className="text-[#c8522a] font-semibold text-xs ml-4 text-right">
                    {ing.quantite}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#c8522a] text-white px-7 py-3.5 rounded-full text-base font-semibold hover:bg-[#a03f1f] hover:-translate-y-0.5 transition-all shadow-[0_4px_16px_rgba(200,82,42,0.35)] hover:shadow-[0_6px_24px_rgba(200,82,42,0.45)]"
            >
              ← Voir toutes les recettes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
