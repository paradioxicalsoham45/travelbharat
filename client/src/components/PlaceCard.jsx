import { Link } from "react-router-dom";
import CategoryBadge from "./CategoryBadge";

export default function PlaceCard({ place }) {
  const image = place.images?.[0];
  const to = `/place/${place.state.slug}/${place.city.slug}/${place.slug}`;

  return (
    <Link
      to={to}
      className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition flex flex-col"
    >
      {image && (
        <img
          src={image.url}
          alt={image.caption || place.name}
          loading="lazy"
          className="h-44 w-full object-cover bg-gray-100"
        />
      )}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <CategoryBadge category={place.category} />
        <h3 className="font-semibold text-lg leading-tight">{place.name}</h3>
        <p className="text-sm text-gray-500">
          {place.city.name}, {place.state.name}
        </p>
        {place.description && (
          <p className="text-sm text-gray-700 line-clamp-2">{place.description}</p>
        )}
      </div>
    </Link>
  );
}