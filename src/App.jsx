import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [udeta, setudeta] = useState([]);
  const [idx, setidx] = useState(1);

  const getdeta = async () => {
    const respond = await axios.get(
      `https://picsum.photos/v2/list?page=${idx}&limit=15`
    );
    setudeta(respond.data);
  };

  useEffect(
    function () {
      getdeta();
    },
    [idx]
  );

  let printuserdeta = <h3 className="text-5xl">No user found </h3>;

  if (udeta.length > 0) {
    printuserdeta = udeta.map(function (elem, idxx) {
      return (
        <a href={elem.url}>
          <div className="bg-gray-800 rounded-xl overflow-hidden shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300">
            <img
              src={elem.download_url}
              alt="gallery"
              className="w-full h-40 object-cover"
            />
            <h4>{elem.author}</h4>
          </div>
        </a>
      );
    });
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 flex flex-col items-center">
      <h1 className="font-black mb-1.5">Gallery UI</h1>

      {/* Image Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 w-full max-w-6xl">
        {printuserdeta}
      </div>
      <div className="flex justify-center mt-10 space-x-6">
        <button
          onClick={() => {
            if (idx > 1) {
              setidx(idx - 1);
            }
          }}
          className="bg-gray-800 hover:bg-gray-700 text-white px-5 py-2 rounded-lg transition duration-300"
        >
          ⬅ Prev
        </button>
        <h3 className=" text-white px-5 py-2 rounded-lg">Page {idx}</h3>
        <button
          onClick={() => {
            setidx(idx + 1);
          }}
          className="bg-gray-800 hover:bg-gray-700 text-white px-5 py-2 rounded-lg transition duration-300"
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}
