import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold mb-2">Page not found</h1>
      <Link to="/" className="text-orange-600 underline">Back to home</Link>
    </div>
  );
}