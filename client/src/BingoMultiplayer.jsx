// import React, { useEffect, useState } from "react";
// import { socket } from "./socket";

// export default function BingoMultiplayer() {
//   const [connected, setConnected] = useState(false);
//   const [players, setPlayers] = useState(0);
//   const [currentNumber, setCurrentNumber] = useState("--");
//   const [calledNumbers, setCalledNumbers] = useState([]);
//   const [winner, setWinner] = useState(null);
//   const [prize, setPrize] = useState(1000);
//   const [card, setCard] = useState(generateCard());
//   const [marked, setMarked] = useState(createEmptyMarks());

//   function createEmptyMarks() {
//     const arr = Array(5)
//       .fill(0)
//       .map(() => Array(5).fill(false));
//     arr[2][2] = true; // free space always marked
//     return arr;
//   }

//   function generateCard() {
//     const ranges = [
//       [1, 15],
//       [16, 30],
//       [31, 45],
//       [46, 60],
//       [61, 75],
//     ];
//     const card = [];
//     for (let i = 0; i < 5; i++) {
//       const [min, max] = ranges[i];
//       const nums = [];
//       while (nums.length < 5) {
//         const n = Math.floor(Math.random() * (max - min + 1)) + min;
//         if (!nums.includes(n)) nums.push(n);
//       }
//       card.push(nums);
//     }
//     card[2][2] = "★";
//     return card;
//   }

//   const getLetter = (colIndex) => ["B", "I", "N", "G", "O"][colIndex];

//   const toggleMark = (col, row) => {
//     const copy = marked.map((r) => [...r]);
//     copy[col][row] = !copy[col][row];
//     setMarked(copy);
//   };

//   useEffect(() => {
//     socket.on("connect", () => setConnected(true));
//     socket.on("disconnect", () => setConnected(false));

//     socket.on("numberCalled", (data) => {
//       setCurrentNumber(data.currentNumber);
//       setCalledNumbers(data.calledNumbers);
//       setPlayers(data.playersConnected);

//       const newMarked = card.map((col, i) =>
//         col.map((num, j) => {
//           if (num === "★") return true;
//           const letter = getLetter(i);
//           return data.calledNumbers.includes(`${letter}${num}`);
//         })
//       );
//       setMarked(newMarked);

//       // voice announce
//       if (data.currentNumber) {
//         const msg = new SpeechSynthesisUtterance(data.currentNumber);
//         speechSynthesis.speak(msg);
//       }
//     });

//     socket.on("bingoWinner", (data) => {
//       setWinner(data.winner);
//       setPrize(data.prize);
//     });

//     return () => {
//       socket.off("connect");
//       socket.off("disconnect");
//       socket.off("numberCalled");
//       socket.off("bingoWinner");
//     };
//   }, [card]);

//   const claimBingo = () => {
//     socket.emit("claimBingo", { card, player: "Player1" });
//   };

//   return (
//     <div className="flex flex-col items-center p-6 min-h-screen bg-gray-100">
//       <h1 className="text-3xl font-bold mb-2">🎱 Multiplayer Bingo</h1>
//       <p>Server: {connected ? "✅ Connected" : "❌ Connecting..."}</p>
//       <p>Players: {players}</p>
//       <p>Prize: 💰 {prize}</p>
//       <p>Winner: 🏆 {winner || "--"}</p>
//       <p className="text-xl mt-3">
//         Current Number:{" "}
//         <span className="text-blue-600 font-bold">{currentNumber}</span>
//       </p>

//       {/* ✅ BINGO letters above */}
//       <div className="mt-6 grid grid-cols-5 gap-2 text-3xl font-extrabold text-blue-900">
//         {["B", "I", "N", "G", "O"].map((letter) => (
//           <div
//             key={letter}
//             className="flex items-center justify-center w-16 h-16 rounded-xl bg-blue-300 shadow-md"
//           >
//             {letter}
//           </div>
//         ))}
//       </div>

//       {/* ✅ Bingo grid */}
//       <div className="grid grid-cols-5 gap-2 bg-white p-4 rounded-lg shadow-lg mt-1">
//         {Array.from({ length: 5 }, (_, row) =>
//           Array.from({ length: 5 }, (_, col) => {
//             const num = card[col][row];
//             const isMarked = marked[col][row];
//             return (
//               <div
//                 key={`${row}-${col}`}
//                 onClick={() => toggleMark(col, row)}
//                 className={`w-16 h-16 flex items-center justify-center font-bold rounded-lg cursor-pointer border-2 transition
//                   ${
//                     isMarked
//                       ? "bg-green-500 text-white border-green-700"
//                       : "bg-gray-50 border-gray-400 hover:bg-gray-200"
//                   }`}
//               >
//                 {num}
//               </div>
//             );
//           })
//         )}
//       </div>

//       <div className="mt-5 flex gap-3">
//         <button
//           onClick={claimBingo}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
//         >
//           🎯 Claim Bingo
//         </button>
//         <button
//           onClick={() => {
//             setCard(generateCard());
//             setMarked(createEmptyMarks());
//           }}
//           className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
//         >
//           🔁 New Card
//         </button>
//       </div>

//       <div className="mt-5 text-sm text-gray-700 max-w-md">
//         <p>Called Numbers:</p>
//         <div className="flex flex-wrap justify-center mt-2">
//           {calledNumbers.map((num) => (
//             <span
//               key={num}
//               className="m-1 px-2 py-1 bg-yellow-200 rounded text-sm"
//             >
//               {num}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
