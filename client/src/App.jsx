// import React, { useEffect, useState } from "react";
// import { socket } from "./socket";

// function generateCard() {
//   const card = Array.from({ length: 5 }, () => Array(5).fill(0));
//   for (let col = 0; col < 5; col++) {
//     const start = 1 + col * 15;
//     const pool = Array.from({ length: 15 }, (_, i) => start + i);
//     for (let i = pool.length - 1; i > 0; i--) {
//       const j = Math.floor(Math.random() * (i + 1));
//       [pool[i], pool[j]] = [pool[j], pool[i]];
//     }
//     for (let row = 0; row < 5; row++) {
//       card[row][col] = pool[row];
//     }
//   }
//   card[2][2] = 0; // free space
//   return card;
// }

// export default function App() {
//   const [card, setCard] = useState(() => generateCard());
//   const [marked, setMarked] = useState(new Set());
//   const [called, setCalled] = useState([]);
//   const [current, setCurrent] = useState(null);
//   const [winner, setWinner] = useState(null);

//   useEffect(() => {
//     socket.emit("setCard", card);

//     socket.on("numberCalled", ({ number, letter, calledNumbers }) => {
//       setCalled(calledNumbers || []);
//       setCurrent({ number, letter });
//     });

//     socket.on("announceWinner", (w) => {
//       setWinner(w.id || w);
//       alert("🎉 Winner: " + (w.id || w));
//     });

//     socket.on("bingoInvalid", () => {
//       alert("❌ Invalid bingo claim — continue playing!");
//     });

//     socket.on("reset", () => {
//       const newCard = generateCard();
//       setCard(newCard);
//       setMarked(new Set());
//       setCalled([]);
//       setCurrent(null);
//       setWinner(null);
//       socket.emit("setCard", newCard);
//     });

//     return () => {
//       socket.off("numberCalled");
//       socket.off("announceWinner");
//       socket.off("bingoInvalid");
//       socket.off("reset");
//     };
//   }, [card]);

//   const toggleMark = (num) => {
//     if (num === 0) return; // skip free space
//     const newMarked = new Set(marked);
//     if (newMarked.has(num)) newMarked.delete(num);
//     else newMarked.add(num);
//     setMarked(newMarked);
//   };

//   const claimBingo = () => {
//     socket.emit("sayBingo");
//   };

//   const newCard = () => {
//     const fresh = generateCard();
//     setCard(fresh);
//     setMarked(new Set());
//     socket.emit("setCard", fresh);
//   };

//   return (
//     <div className="p-6 max-w-3xl mx-auto text-center">
//       <h1 className="text-4xl font-bold mb-4 text-white">🎱 Multiplayer Bingo</h1>

//       <div className="mb-3 text-gray-300">
//         <div>
//           Current Number:{" "}
//           <strong>
//             {current ? `${current.letter} ${current.number}` : "--"}
//           </strong>
//         </div>
//         <div>Called: {called.length ? called.join(", ") : "--"}</div>
//         <div>Winner: 🏆 {winner || "--"}</div>
//       </div>

//       {/* Bingo Grid */}
//       <div className="inline-block">
//         <div className="grid grid-cols-5 gap-2 bg-slate-800 p-3 rounded-lg">
//           {["B", "I", "N", "G", "O"].map((letter) => (
//             <div key={letter} className="font-bold text-yellow-400 text-xl">
//               {letter}
//             </div>
//           ))}

//           {card.map((row, rIdx) =>
//             row.map((num, cIdx) => {
//               const isMarked = num === 0 || marked.has(num);
//               return (
//                 <div
//                   key={`${rIdx}-${cIdx}`}
//                   onClick={() => toggleMark(num)}
//                   className={`p-3 cursor-pointer rounded-lg text-lg font-semibold border border-slate-600 
//                     ${
//                       num === 0
//                         ? "bg-green-400 text-black"
//                         : isMarked
//                         ? "bg-yellow-400 text-black"
//                         : "bg-slate-600 text-white"
//                     }`}
//                 >
//                   {num === 0 ? "★" : num}
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>

//       <div className="mt-5 flex justify-center gap-4">
//         <button
//           onClick={claimBingo}
//           className="bg-yellow-400 text-black px-5 py-2 rounded font-semibold"
//         >
//           🎯 Claim Bingo
//         </button>
//         <button
//           onClick={newCard}
//           className="bg-slate-700 px-5 py-2 rounded text-white"
//         >
//           🔁 New Card
//         </button>
//       </div>
//     </div>
//   );
// }
