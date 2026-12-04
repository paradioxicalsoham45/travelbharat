import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/client";
import PlaceCard from "../components/PlaceCard";
import Pagination from "../components/Pagination";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Loading from "../components/Loading";

export default function PlacesPage() {
  useDocumentTitle("Explore places");
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const state = params.get("state") || "";
  const category = params.get("category") || "";
  const page = parseInt(params.get("page")) || 1;

  const [input, setInput] = useState(q);
  const [states, setStates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState({ total: 0, pages: 0, results: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => setInput(q), [q]);

  useEffect(() => {
    Promise.all([api.get("/states"), api.get("/places/categories")])
      .then(([s, c]) => {
        setStates(s.data);
        setCategories(c.data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    api
      .get("/places", { params: { q, state, category, page, limit: 9 } })
      .then((res) => !cancelled && setData(res.data))
      .catch(() => !cancelled && setError("Could not load places."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [q, state, category, page]);

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) =>
      v ? next.set(k, v) : next.delete(k),
    );
    if (!("page" in changes)) next.delete("page");
    setParams(next);
  };

  const field = "border border-gray-300 rounded-md px-3 py-2 bg-white";

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Explore places</h1>

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            update({ q: input.trim() });
          }}
          className="flex gap-2 flex-1"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search by place, state, city or category"
            className={`${field} flex-1`}
          />
          <button className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700">
            Search
          </button>
        </form>

        <select
          value={state}
          onChange={(e) => update({ state: e.target.value })}
          className={field}
        >
          <option value="">All states</option>
          {states.map((s) => (
            <option key={s._id} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          value={category}
          onChange={(e) => update({ category: e.target.value })}
          className={field}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {(q || state || category) && (
        <button
          onClick={() => setParams({})}
          className="text-sm text-orange-600 underline mb-4"
        >
          Clear all filters
        </button>
      )}

      {loading && (
        <p className="text-gray-500">
          <Loading />
        </p>
      )}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <>
          <p className="text-sm text-gray-500 mb-4">
            {data.total} place(s) found
          </p>
          {data.results.length === 0 ? (
            <p className="text-gray-600">
              No places match your search. Try different filters.
            </p>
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
        </>
      )}
    </div>
  );
}
