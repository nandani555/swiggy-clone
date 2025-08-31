import { placegro } from "../Utility/placegro";
import React, { useState } from "react";
export default function Placegrocery(){
   
  const [showAll, setShowAll] = useState(false);

  // First 11 items
  const visibleplacegros = showAll ? placegro : placegro.slice(0, 11);

  return (
    <div className="w-[70%] mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-5">Cities with grocery delivery</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {visibleplacegros.map((placegro, index) => (
          <a
            key={index}
            href={placegro.link}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-400 rounded-lg p-4 text-center shadow-sm hover:shadow-md transition"
          >
            {placegro.text}
          </a>
        ))}

        {/* Show More / Show Less Button */}
        {!showAll && placegro.length > 11 && (
          <button
            onClick={() => setShowAll(true)}
            className="border  border-gray-400 rounded-lg p-4 text-center font-semibold text-orange-500 hover:text-orange-600"
          >
            Show More ⌄
          </button>
        )}

        {showAll && (
          <button
            onClick={() => setShowAll(false)}
            className="border  border-gray-400 rounded-lg p-4 text-center font-semibold text-orange-500 hover:text-orange-600"
          >
            Show Less ⌃
          </button>
        )}
      </div>
    </div>
  );
}