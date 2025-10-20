import React from "react";

export default function BingoCard({ card }) {
  return (
    <div className="grid grid-cols-5 gap-2 bg-white p-3 rounded-xl shadow-lg">
      {["B", "I", "N", "G", "O"].map((l) => (
        <div key={l} className="font-bold text-lg text-center">
          {l}
        </div>
      ))}
      {card.map((num, i) => (
        <div
          key={i}
          className="text-center py-2 rounded-md bg-blue-100 hover:bg-blue-300"
        >
          {num}
        </div>
      ))}
    </div>
  );
}
