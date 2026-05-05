import React from "react";
import { useState } from "react";

function Card({ data, state }) {
  const [toogle, setToggle] = useState(true);
  function prevClick() {
    state((prev) => {
      let a = prev - 1;
      if (a === 0) return prev;
      return prev - 1;
    });
  }

  function NextClick() {
    state((prev) => {
      let a = prev + 1;
      if (a === 31) {
        prev = 1;
      }
      return prev + 1;
    });
  }

  return (
    <div className="px-4 py-6  min-h-screen">
      {/* Buttons */}
      <div className="flex gap-3 mb-6 justify-center">
        <button
          onClick={prevClick}
          className="px-4 py-2 rounded-full bg-gray-300 text-sm sm:text-base hover:bg-gray-400 active:scale-95 transition"
        >
          Prev
        </button>

        <button
          onClick={NextClick}
          className="px-4 py-2 rounded-full bg-blue-500 text-white text-sm sm:text-base hover:bg-blue-600 active:scale-95 transition"
        >
          Next
        </button>
      </div>

      {/* Cards Grid */}
      <div
        className="grid gap-4 
                      grid-cols-1 
                      sm:grid-cols-2 
                      lg:grid-cols-3"
      >
        {data.map((ele, i) => (
          <div key={i} className="flex justify-center">
            <div className="bg-gray-700 shadow-md hover:shadow-xl rounded-2xl p-5 w-full max-w-sm transition duration-300">
              <p className="text-white-600 text-sm sm:text-base mb-4 leading-relaxed">
                {ele.content}
              </p>

              <p className="font-semibold text-green-700 text-sm sm:text-base">
                — {ele.author}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
