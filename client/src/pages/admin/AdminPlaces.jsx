import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import Pagination from "../../components/Pagination";
import useDocumentTitle from "../../hooks/useDocumentTitle";

export default function AdminPlaces() {
  useDocumentTitle("Admin: Places");
  const [input, setInput] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ total: 0, pages: 0, results: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .get("/places", { params: { q, page, limit: 10 } })
      .then((res) => !cancelled && setData(res.data))
      .catch(() => !cancelled && setError("Could not load places"))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [q, page, reload]);

  const fail = (err) =>
    alert(err.response?.data?.message || "Something went wrong");

  const toggleVerify = async (p) => {
    try {
      await api.patch(`/admin/places/${p._id}/verify`, {
        verified: !p.verified,
      });
      setReload((r) => r + 1);
    } catch (err) {
      fail(err);
    }
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/admin/places/${p._id}`);
      setReload((r) => r + 1);
    } catch (err) {
      fail(err);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h1 className="text-2xl font-bold">Places ({data.total})</h1>
        <Link
          to="/admin/places/new"
          className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700"
        >
          + Add place
        </Link>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setPage(1);
          setQ(input.trim());
        }}
        className="flex gap-2 mb-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search places"
          className="flex-1 border border-gray-300 rounded-md px-3 py-2 bg-white"
        />
        <button className="border border-gray-300 bg-white px-4 rounded-md">
          Search
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Location</th>
                <th className="p-3">Category</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.results.map((p) => (
                <tr key={p._id} className="border-t border-gray-100">
                  <td className="p-3 font-medium">
                    {p.name} {p.featured && <span title="Featured">★</span>}
                  </td>
                  <td className="p-3">
                    {p.city.name}, {p.state.name}
                  </td>
                  <td className="p-3">{p.category}</td>
                  <td className="p-3">
                    <button
                      onClick={() => toggleVerify(p)}
                      className={`text-xs px-2 py-1 rounded-full ${
                        p.verified
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {p.verified ? "Verified" : "Unverified"}
                    </button>
                  </td>
                  <td className="p-3 text-right whitespace-nowrap">
                    <Link
                      to={`/admin/places/${p._id}/edit`}
                      className="text-orange-600 underline mr-4"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => remove(p)}
                      className="text-red-600 underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {data.results.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-500">
                    No places found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        page={data.page || page}
        pages={data.pages}
        onChange={setPage}
      />
    </div>
  );
}
