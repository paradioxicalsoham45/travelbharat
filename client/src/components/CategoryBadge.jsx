const styles = {
  Heritage: "bg-amber-100 text-amber-800",
  Nature: "bg-green-100 text-green-800",
  Religious: "bg-purple-100 text-purple-800",
  Adventure: "bg-blue-100 text-blue-800",
};

export default function CategoryBadge({ category }) {
  return (
    <span
      className={`text-xs w-fit font-medium px-2 py-1 rounded-lg ${
        styles[category] || "bg-gray-100 text-gray-700"
      }`}
    >
      {category}
    </span>
  );
}
