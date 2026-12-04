import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import api from "../api/client";
import PlaceCard from "../components/PlaceCard";
import Pagination from "../components/Pagination";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Loading from "../components/Loading";

export default function StatePage() {
  const { stateSlug } = useParams();
  const [params, setParams] = useSearchParams();
  const city = params.get("city") || "";
  const category = params.get("category") || "";
  const page = parseInt(params.get("page")) || 1;

  const [state, setState] = useState(null);
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState({ total: 0, pages: 0, results: [] });
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useDocumentTitle(state?.name, state?.description);

  useEffect(() => {
    setState(null);
    setNotFound(false);
    api
      .get(`/states/${stateSlug}`)
      .then((res) => setState(res.data))
      .catch(() => setNotFound(true));
    api
      .get("/places/categories")
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, [stateSlug]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .get("/places", {
        params: { state: stateSlug, city, category, page, limit: 9 },
      })
      .then((res) => !cancelled && setData(res.data))
      .catch(() => !cancelled && setData({ total: 0, pages: 0, results: [] }))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [stateSlug, city, category, page]);

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) =>
      v ? next.set(k, v) : next.delete(k),
    );
    if (!("page" in changes)) next.delete("page");
    setParams(next);
  };

  if (notFound) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-2">State not found</h1>
        <Link to="/" className="text-orange-600 underline">
          Back to home
        </Link>
      </div>
    );
  }
  if (!state) return <p className="text-gray-500">Loading...</p>;

  const chip = (active) =>
    `px-3 py-1 rounded-full text-sm border ${
      active
        ? "bg-orange-600 text-white border-orange-600"
        : "bg-white border-gray-300 hover:border-orange-400"
    }`;

  return (
    <div>
      <nav className="text-sm text-gray-500 mb-3">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        / {state.name}
      </nav>

      <h1 className="text-3xl font-bold">{state.name}</h1>
      <p className="text-gray-500 mb-1">
        {state.type} · {state.region} India
      </p>
      {state.description && (
        <p className="text-gray-700 mb-6">{state.description}</p>
      )}

      <h2 className="font-semibold mb-2">Cities</h2>
      <div className="flex flex-wrap gap-2 mb-4">
        <button className={chip(!city)} onClick={() => update({ city: "" })}>
          All
        </button>
        {state.cities.map((c) => (
          <button
            key={c._id}
            className={chip(city === c.slug)}
            onClick={() => update({ city: c.slug })}
          >
            {c.name} ({c.placeCount})
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          className={chip(!category)}
          onClick={() => update({ category: "" })}
        >
          All categories
        </button>
        {categories.map((c) => (
          <button
            key={c.name}
            className={chip(category === c.name)}
            onClick={() => update({ category: c.name })}
          >
            {c.name}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-gray-500">
          <Loading />
        </p>
      ) : data.results.length === 0 ? (
        <p className="text-gray-600">No places found for these filters.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.results.map((p) => (
            <PlaceCard key={p._id} place={p} />
          ))}
        </div>
      )}
      <Pagination
        page={data.page || page}
        pages={data.pages}
        onChange={(n) => update({ page: String(n) })}
      />
    </div>
  );
}
