export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const btn =
    "px-3 py-1 border border-gray-300 rounded disabled:opacity-40 bg-white";
  return (
    <div className="flex items-center justify-center gap-3 mt-8">
      <button
        className={btn}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Previous
      </button>
      <span className="text-sm text-gray-600">
        Page {page} of {pages}
      </span>
      <button
        className={btn}
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
