import { useState } from "react";
import data from "../data/data.json";
import RecipeCard from "../components/RecipeCard";
import Header from "../components/Header";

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
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Banner */}
      <section className="relative bg-gradient-to-br from-[#3d1a08] via-[#c8522a] to-[#e87c50] py-20 px-6 overflow-hidden text-center">
        {/* Decorative circles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-96 h-96 rounded-full bg-white/[0.06] -right-24 -top-36"></div>
          <div className="absolute w-64 h-64 rounded-full bg-white/[0.06] -left-16 -bottom-20"></div>
          <div className="absolute w-36 h-36 rounded-full bg-white/[0.04] right-[30%] top-2"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-white/75 text-sm font-medium tracking-widest mb-4">
            🌿 Cuisine Marocaine Authentique
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white font-bold leading-tight mb-4">
            Découvrez les saveurs
            <br />
            <em className="text-[#ffd4b8] not-italic font-normal">du Maroc</em>
          </h1>
          <p className="text-white/80 text-base mb-9 leading-relaxed">
            Des recettes traditionnelles transmises de génération en génération
          </p>
          <div className="flex justify-center">
            <input
              type="text"
              placeholder="Tapez au moins 3 caractères..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-1/2 p-3 rounded-lg text-gray-900 outline-none"
            />
          </div>
        </div>
      </section>

      {/* Counter */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-baseline gap-2.5">
          <span className="font-heading text-4xl font-bold text-[#c8522a]">
            {filteredRecettes.length}
          </span>
          <span className="text-[#6b5744] text-base">
            {filteredRecettes.length <= 1
              ? "recette trouvée"
              : "recettes trouvées"}
            {search && search.length >= 3 && (
              <span className="font-semibold text-[#1a1008]">
                {" "}
                pour « {search} »
              </span>
            )}
          </span>
        </div>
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
