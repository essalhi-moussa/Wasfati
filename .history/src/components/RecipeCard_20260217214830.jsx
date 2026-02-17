import { Link } from "react-router-dom";
import { slugify } from "../utils/slugify";

export default function RecipeCard({ recette }) {
  const slug = slugify(recette.titre);

  return (
    <Link
      to={`/recette/${slug}`}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-[1.02] transition"
    >
      <img
        src={recette.imgLink}
        alt={recette.titre}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">{recette.titre}</h2>

        <p className="text-sm text-gray-600 mb-2">
          ⏱ {recette.tempsMinute} min
        </p>

        <p className="text-sm text-gray-700 line-clamp-3 mb-3">
          {recette.description}
        </p>

        <ul className="text-sm text-gray-600">
          {recette.ingredients.slice(0, 4).map((ing, index) => (
            <li key={index}>- {ing.nom}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
