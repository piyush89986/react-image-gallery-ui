import React from "react";

export default function card() {
  return (
    <div>
      <div className="bg-gray-800 rounded-xl overflow-hidden shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300">
        <img
          src="https://via.placeholder.com/300"
          alt="gallery"
          className="w-full h-40 object-cover"
        />
      </div>
      <div className="flex justify-center mt-10 space-x-6">
        <button
          onClick={getdeta}
          className="bg-gray-800 hover:bg-gray-700 text-white px-5 py-2 rounded-lg transition duration-300"
        >
          ⬅ Prev
        </button>
        <button className="bg-gray-800 hover:bg-gray-700 text-white px-5 py-2 rounded-lg transition duration-300">
          Next ➡
        </button>
      </div>
    </div>
  );
}
