import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 text-center p-6">
      <h1 className="text-6xl font-bold text-orange-600">404</h1>
      <p className="text-xl text-gray-700 mt-4">Page introuvable 😢</p>

      <Link
        to="/"
        className="mt-6 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
      >
        Retour à l'accueil
      </Link>
    </div>
  );
}
