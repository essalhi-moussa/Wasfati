import { useState } from "react";
import data from "../data/data.json";
import RecipeCard from "../components/RecipeCard";

export default function Home() {
  const recettes = data.content;
  const [search, setSearch] = useState("");

  const filteredRecettes =
    search.length < 3
      ? recettes
      : recettes.filter((recette) => {
          const text = search.toLowerCase();

          const titre = recette.titre.toLowerCase();
          const desc = recette.description.toLowerCase();

          const ingredients = recette.ingredients
            .map((ing) => ing.nom.toLowerCase())
            .join(" ");

          return (
            titre.includes(text) ||
            desc.includes(text) ||
            ingredients.includes(text)
          );
        });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-600">Wasfati</h1>

          <nav className="flex gap-4 text-gray-700 font-medium">
            <a href="#" className="hover:text-orange-600">
              Accueil
            </a>
            <a href="#" className="hover:text-orange-600">
              Recettes
            </a>
            <a href="#" className="hover:text-orange-600">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Banner */}
      <section className="bg-orange-500 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trouvez la recette parfaite 🍲
          </h2>

          <p className="mb-6 text-lg">
            Recherchez parmi nos meilleures recettes marocaines et
            internationales.
          </p>

          <input
            type="text"
            placeholder="Tapez au moins 3 caractères..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/2 p-3 rounded-lg text-gray-900 outline-none"
          />
        </div>
      </section>

      {/* Counter */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h3 className="text-xl font-semibold text-gray-800">
          {filteredRecettes.length} recette(s) trouvée(s)
        </h3>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-4 pb-10">
        {filteredRecettes.length === 0 ? (
          <p className="text-center text-gray-700 text-lg bg-white p-6 rounded-xl shadow">
            Aucune recette ne contient "{search}". Vous pouvez chercher "tarte",
            "poulet", etc.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecettes.map((recette) => (
              <RecipeCard key={recette.id} recette={recette} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
