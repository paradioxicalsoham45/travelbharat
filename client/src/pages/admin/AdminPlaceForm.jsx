import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/client";
import useDocumentTitle from "../../hooks/useDocumentTitle";

const empty = {
  name: "",
  state: "",
  city: "",
  category: "Heritage",
  description: "",
  historicalSignificance: "",
  bestTimeToVisit: "",
  entryFee: "",
  timings: "",
  mapLink: "",
  sourceUrl: "",
  images: [{ url: "", caption: "" }],
  nearbyAttractions: [],
  featured: false,
  verified: false,
};

export default function AdminPlaceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  useDocumentTitle(id ? "Admin: Edit place" : "Admin: Add place");

  const [form, setForm] = useState(empty);
  const [states, setStates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cities, setCities] = useState([]);
  const [statePlaces, setStatePlaces] = useState([]);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  useEffect(() => {
    api.get("/states").then((r) => setStates(r.data));
    api
      .get("/places/categories")
      .then((r) => setCategories(r.data.map((c) => c.name)));
  }, []);

  // Pre-fill when editing
  useEffect(() => {
    if (!id) return;
    api
      .get(`/admin/places/${id}`)
      .then(({ data: p }) => {
        setForm({
          name: p.name,
          state: p.state._id,
          city: p.city._id,
          category: p.category,
          description: p.description || "",
          historicalSignificance: p.historicalSignificance || "",
          bestTimeToVisit: p.bestTimeToVisit || "",
          entryFee: p.entryFee || "",
          timings: p.timings || "",
          mapLink: p.mapLink || "",
          sourceUrl: p.sourceUrl || "",
          images: p.images?.length
            ? p.images.map((i) => ({ url: i.url, caption: i.caption || "" }))
            : [{ url: "", caption: "" }],
          nearbyAttractions: (p.nearbyAttractions || []).map((n) => n._id),
          featured: p.featured,
          verified: p.verified,
        });
      })
      .catch(() => setError("Could not load this place"))
      .finally(() => setLoading(false));
  }, [id]);

  // Load cities and nearby-place options for the chosen state
  const stateSlug = states.find((s) => s._id === form.state)?.slug;
  useEffect(() => {
    if (!stateSlug) {
      setCities([]);
      setStatePlaces([]);
      return;
    }
    api
      .get("/cities", { params: { state: stateSlug } })
      .then((r) => setCities(r.data));
    api
      .get("/places", { params: { state: stateSlug, limit: 50 } })
      .then((r) => setStatePlaces(r.data.results));
  }, [stateSlug]);

  const changeState = (value) =>
    setForm((f) => ({ ...f, state: value, city: "", nearbyAttractions: [] }));

  const updateImage = (i, key, value) =>
    setForm((f) => ({
      ...f,
      images: f.images.map((img, idx) =>
        idx === i ? { ...img, [key]: value } : img,
      ),
    }));
  const addImage = () =>
    setForm((f) => ({ ...f, images: [...f.images, { url: "", caption: "" }] }));
  const removeImage = (i) =>
    setForm((f) => ({ ...f, images: f.images.filter((_, idx) => idx !== i) }));

  const toggleNearby = (pid) =>
    setForm((f) => ({
      ...f,
      nearbyAttractions: f.nearbyAttractions.includes(pid)
        ? f.nearbyAttractions.filter((x) => x !== pid)
        : [...f.nearbyAttractions, pid],
    }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    const payload = {
      ...form,
      images: form.images
        .map((i) => ({ url: i.url.trim(), caption: i.caption.trim() }))
        .filter((i) => i.url),
    };
    try {
      if (id) await api.put(`/admin/places/${id}`, payload);
      else await api.post("/admin/places", payload);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save");
      window.scrollTo(0, 0);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-gray-500">Loading...</p>;

  const field = "w-full border border-gray-300 rounded-md px-3 py-2 bg-white";
  const label = "block text-sm font-medium mb-1";
  const otherPlaces = statePlaces.filter((p) => p._id !== id);

  return (
    <form onSubmit={submit} className="max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          {id ? "Edit place" : "Add place"}
        </h1>
        <Link to="/admin" className="text-sm text-gray-600 underline">
          Cancel
        </Link>
      </div>

      {error && (
        <p className="bg-red-50 text-red-700 border border-red-200 rounded p-3 text-sm">
          {error}
        </p>
      )}

      <div>
        <label className={label}>Name *</label>
        <input
          required
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          className={field}
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className={label}>State *</label>
          <select
            required
            value={form.state}
            onChange={(e) => changeState(e.target.value)}
            className={field}
          >
            <option value="">Select state</option>
            {states.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={label}>City *</label>
          <select
            required
            value={form.city}
            onChange={(e) => set("city", e.target.value)}
            className={field}
          >
            <option value="">Select city</option>
            {cities.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={label}>Category *</label>
          <select
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            className={field}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={label}>Description *</label>
        <textarea
          required
          rows="4"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          className={field}
        />
      </div>

      <div>
        <label className={label}>Historical significance</label>
        <textarea
          rows="3"
          value={form.historicalSignificance}
          onChange={(e) => set("historicalSignificance", e.target.value)}
          className={field}
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className={label}>Best time to visit</label>
          <input
            value={form.bestTimeToVisit}
            onChange={(e) => set("bestTimeToVisit", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label}>Entry fee</label>
          <input
            value={form.entryFee}
            onChange={(e) => set("entryFee", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label}>Timings</label>
          <input
            value={form.timings}
            onChange={(e) => set("timings", e.target.value)}
            className={field}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={label}>Map link</label>
          <input
            value={form.mapLink}
            onChange={(e) => set("mapLink", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label}>Source URL (reference page)</label>
          <input
            value={form.sourceUrl}
            onChange={(e) => set("sourceUrl", e.target.value)}
            className={field}
          />
        </div>
      </div>

      <div>
        <label className={label}>Images</label>
        <div className="space-y-2">
          {form.images.map((img, i) => (
            <div key={i} className="flex flex-col sm:flex-row gap-2">
              <input
                placeholder="Image URL"
                value={img.url}
                onChange={(e) => updateImage(i, "url", e.target.value)}
                className={`${field} sm:flex-[2]`}
              />
              <input
                placeholder="Caption / credit"
                value={img.caption}
                onChange={(e) => updateImage(i, "caption", e.target.value)}
                className={`${field} sm:flex-1`}
              />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="text-red-600 text-sm underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addImage}
          className="text-sm text-orange-600 underline mt-2"
        >
          + Add another image
        </button>
      </div>

      {form.state && (
        <div>
          <label className={label}>Nearby attractions (same state)</label>
          {otherPlaces.length === 0 ? (
            <p className="text-sm text-gray-500">
              No other places in this state yet.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-1 max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3 bg-white">
              {otherPlaces.map((p) => (
                <label key={p._id} className="text-sm flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.nearbyAttractions.includes(p._id)}
                    onChange={() => toggleNearby(p._id)}
                  />
                  {p.name}
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex gap-6">
        <label className="text-sm flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => set("featured", e.target.checked)}
          />
          Featured on homepage
        </label>
        <label className="text-sm flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.verified}
            onChange={(e) => set("verified", e.target.checked)}
          />
          Verified
        </label>
      </div>

      <button
        disabled={saving}
        className="bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 disabled:opacity-50"
      >
        {saving ? "Saving..." : id ? "Save changes" : "Create place"}
      </button>
    </form>
  );
}
