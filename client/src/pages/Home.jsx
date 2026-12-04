import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";
import PlaceCard from "../components/PlaceCard";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle("");
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [states, setStates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api.get("/states"),
      api.get("/places/categories"),
      api.get("/places", { params: { featured: true, limit: 4 } }),
    ])
      .then(([s, c, f]) => {
        setStates(s.data);
        setCategories(c.data);
        setFeatured(f.data.results);
      })
      .catch(() => setError("Could not load data. Is the server running?"));
  }, []);

  const search = (e) => {
    e.preventDefault();
    navigate(`/places?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="space-y-12">
      <section className="text-center py-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">
          Explore India State by State
        </h1>
        <p className="text-gray-600 mb-6">
          Discover destinations, heritage, nature, and culture across the
          country.
        </p>
        <form onSubmit={search} className="max-w-xl mx-auto flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a place, state, or category"
            className="flex-1 border border-gray-300 rounded-md px-4 py-2 bg-white"
          />
          <button className="bg-orange-600 text-white px-5 py-2 rounded-md hover:bg-orange-700">
            Search
          </button>
        </form>
      </section>

      {error && <p className="text-red-600 text-center">{error}</p>}

      <section>
        <h2 className="text-xl font-semibold mb-4">Browse by category</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <Link
              key={c.name}
              to={`/places?category=${c.name}`}
              className="bg-white border border-gray-200 rounded-full px-4 py-2 text-sm hover:border-orange-400"
            >
              {c.name} <span className="text-gray-400">({c.count})</span>
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-4">Featured destinations</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <PlaceCard key={p._id} place={p} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold mb-4">
          States and Union Territories
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {states.map((s) => (
            <Link
              key={s._id}
              to={`/states/${s.slug}`}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg">{s.name}</h3>
              <p className="text-sm text-gray-500">{s.region} India</p>
              <p className="text-sm text-orange-600 mt-2">
                {s.placeCount} places
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
