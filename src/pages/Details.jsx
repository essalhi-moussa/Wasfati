import { Link, useParams, Navigate } from "react-router-dom";
import data from "../data/data.json";
import { slugify } from "../utils/slugify";

export default function Details() {
  const { slug } = useParams();
  const recettes = data.content;

  const recette = recettes.find((r) => slugify(r.titre) === slug);

  if (!recette) {
    return <Navigate to="/notfound" />;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow overflow-hidden">
        <img
          src={recette.imgLink}
          alt={recette.titre}
          className="w-full h-72 object-cover"
        />

        <div className="p-6">
          <h1 className="text-3xl font-bold text-orange-600 mb-2">
            {recette.titre}
          </h1>

          <p className="text-gray-700 mb-4">
            ⏱ Temps de préparation :{" "}
            <span className="font-semibold">{recette.tempsMinute} min</span>
          </p>

          <p className="text-gray-800 mb-6">{recette.description}</p>

          <h2 className="text-xl font-semibold mb-3">Ingrédients :</h2>

          <ul className="space-y-2">
            {recette.ingredients.map((ing, index) => (
              <li
                key={index}
                className="flex justify-between bg-gray-50 p-2 rounded-lg"
              >
                <span>{ing.nom}</span>
                <span className="font-semibold text-gray-700">
                  {ing.quantite}
                </span>
              </li>
            ))}
          </ul>

          <Link
            to="/"
            className="inline-block mt-6 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
          >
            ⬅ Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
