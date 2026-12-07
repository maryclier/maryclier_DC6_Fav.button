"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorited(!isFavorited)}
      className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
