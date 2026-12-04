import { useEffect } from "react";

export default function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title
      ? `${title} | TravelBharat`
      : "TravelBharat – Explore India State by State";

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", description.slice(0, 160));
    }
  }, [title, description]);
}
