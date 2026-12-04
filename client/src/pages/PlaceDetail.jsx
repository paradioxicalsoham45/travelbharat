import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/client";
import Gallery from "../components/Gallery";
import CategoryBadge from "../components/CategoryBadge";
import PlaceCard from "../components/PlaceCard";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Loading from "../components/Loading";

export default function PlaceDetail() {
  const { state, city, slug } = useParams();
  const [place, setPlace] = useState(null);
  const [error, setError] = useState("");

  useDocumentTitle(place?.name, place?.description);

  useEffect(() => {
    setPlace(null);
    setError("");
    api
      .get(`/places/${state}/${city}/${slug}`)
      .then((res) => setPlace(res.data))
      .catch((err) =>
        setError(
          err.response?.status === 404
            ? "Place not found"
            : "Could not load this place",
        ),
      );
    window.scrollTo(0, 0);
  }, [state, city, slug]);

  if (error) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-2">{error}</h1>
        <Link to="/places" className="text-orange-600 underline">
          Browse all places
        </Link>
      </div>
    );
  }
  if (!place)
    return (
      <p className="text-gray-500">
        <Loading />
      </p>
    );

  const info = [
    ["Best time to visit", place.bestTimeToVisit],
    ["Entry fee", place.entryFee],
    ["Timings", place.timings],
  ].filter(([, value]) => value);

  return (
    <article>
      <nav className="text-sm text-gray-500 mb-3">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        <Link to={`/states/${place.state.slug}`} className="hover:underline">
          {place.state.name}
        </Link>{" "}
        /{" "}
        <Link
          to={`/states/${place.state.slug}?city=${place.city.slug}`}
          className="hover:underline"
        >
          {place.city.name}
        </Link>
      </nav>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <h1 className="text-3xl font-bold">{place.name}</h1>
        <CategoryBadge category={place.category} />
        {place.verified && (
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-emerald-100 text-emerald-800">
            Verified
          </span>
        )}
      </div>

      <Gallery key={place._id} images={place.images} name={place.name} />

      <div className="grid md:grid-cols-3 gap-8 mt-8">
        <div className="md:col-span-2 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-2">Overview</h2>
            <p className="text-gray-700 leading-relaxed">{place.description}</p>
          </section>

          {place.historicalSignificance && (
            <section>
              <h2 className="text-xl font-semibold mb-2">
                Historical significance
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {place.historicalSignificance}
              </p>
            </section>
          )}
        </div>

        <aside className="bg-white border border-gray-200 rounded-lg p-5 h-fit space-y-4">
          <h2 className="font-semibold">Visitor information</h2>
          {info.map(([label, value]) => (
            <div key={label}>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                {label}
              </p>
              <p className="text-sm text-gray-800">{value}</p>
            </div>
          ))}
          {place.mapLink && (
            <a
              href={place.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-orange-600 text-white rounded-md py-2 hover:bg-orange-700"
            >
              View on map
            </a>
          )}
          {place.sourceUrl && (
            <a
              href={place.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-sm text-orange-600 underline"
            >
              Image Source: Incredible India
            </a>
          )}
        </aside>
      </div>

      {place.nearbyAttractions?.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Nearby attractions</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {place.nearbyAttractions.map((p) => (
              <PlaceCard key={p._id} place={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
