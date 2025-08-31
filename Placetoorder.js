import { place } from "../Utility/place";
import React, { useState } from "react";
export default function Placetoorder(){
   
  const [showAll, setShowAll] = useState(false);

  // First 11 items
  const visiblePlaces = showAll ? place : place.slice(0, 11);

  return (
    <div className="w-[70%] mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-5">Cities with food delivery</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {visiblePlaces.map((place, index) => (
          <a
            key={index}
            href={place.link}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-400 rounded-lg p-4 text-center shadow-sm hover:shadow-md transition"
          >
            {place.text}
          </a>
        ))}

        {/* Show More / Show Less Button */}
        {!showAll && place.length > 11 && (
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
