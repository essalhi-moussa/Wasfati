import { Link } from "react-router-dom";
import { slugify } from "../utils/slugify";

export default function RecipeCard({ recette }) {
  const slug = slugify(recette.titre);

  return (
    <Link
      to={`/recette/${slug}`}
      className="group bg-white rounded-2xl overflow-hidden border border-[#e8d9c8] shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-[#f0a882] transition-all duration-300 flex flex-col animate-fade-up"
    >
      <img
        src={recette.imgLink}
        alt={recette.titre}
        className="w-full h-48 object-cover"
      />

      <div className="p-5 flex flex-col gap-2 flex-1">
        <h3 className="font-heading text-[1.05rem] font-bold text-[#1a1008] leading-snug">
          {recette.titre}
        </h3>

        <div className="flex items-center gap-1.5 text-sm text-[#c8522a] font-semibold">
          <span>⏱</span>
          <span> {recette.tempsMinute} min</span>
        </div>

        <p className="text-sm text-[#6b5744] leading-relaxed line-clamp-2">
          {recette.description}
        </p>

        <div className="mt-auto pt-2.5 border-t border-[#e8d9c8]">
          <p className="text-[0.72rem] font-bold text-[#6b5744] uppercase tracking-wide mb-1">
            Ingrédients :
          </p>
          <p className="text-[0.82rem] text-[#6b5744]">
            {recette.ingredients
              .slice(0, 4)
              .map((i) => i.nom)
              .join(", ")}
            {recette.ingredients.length > 4 && (
              <span className="text-[#c8522a] font-semibold">
                {" "}
                +{recette.ingredients.length - 4}
              </span>
            )}
          </p>
        </div>
      </div>
    </Link>
  );
}
