import React, { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:4000");

export default function BingoCaller() {
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [currentLetter, setCurrentLetter] = useState<string>("");
  const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
  const [progress, setProgress] = useState<string>("0/75");
  const [prize, setPrize] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  // Voice readout
  const speakNumber = (num: number, letter: string) => {
    const speech = new SpeechSynthesisUtterance(`${letter} ${num}`);
    speech.lang = "en-US";
    speech.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };

  // Handle socket updates
  useEffect(() => {
    socket.on("numberCalled", (data) => {
      setCurrentNumber(data.number);
      setCurrentLetter(data.letter);
      setCalledNumbers(data.calledNumbers);
      setProgress(data.progress);
      setPrize(data.prize);
      speakNumber(data.number, data.letter);
    });

    socket.on("paused", () => setPaused(true));
    socket.on("resumed", () => setPaused(false));
    socket.on("reset", () => {
      setCalledNumbers([]);
      setCurrentNumber(null);
      setCurrentLetter("");
      setProgress("0/75");
      setPrize(0);
    });

    return () => {
      socket.off("numberCalled");
      socket.off("paused");
      socket.off("resumed");
      socket.off("reset");
    };
  }, []);

  // Send commands to server
  const startGame = () => socket.emit("startGame");
  const pauseGame = () => socket.emit("pauseGame");
  const resumeGame = () => socket.emit("resumeGame");
  const resetGame = () => socket.emit("resetGame");

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-400 to-red-500 flex flex-col items-center justify-center p-10 text-center text-white">
      <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg">🎱 Bingo Caller</h1>

      {/* Current number display */}
      <div className="relative bg-white text-red-600 rounded-full shadow-2xl border-8 border-yellow-300 w-64 h-64 flex flex-col items-center justify-center animate-pulse">
        {currentNumber ? (
          <>
            <span className="text-6xl text-blue-600 font-bold">{currentLetter}</span>
            <span className="text-8xl font-extrabold">{currentNumber}</span>
          </>
        ) : (
          <span className="text-3xl text-gray-400">--</span>
        )}
      </div>

      {/* Info section */}
      <div className="mt-8 text-lg">
        <p className="font-bold">Progress: {progress}</p>
        <p className="font-bold">Prize: 💰 {prize}</p>
        <p className="font-bold text-yellow-100 mt-2">
          {paused ? "⏸ Game Paused" : "▶ Game Running"}
        </p>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={startGame}
          className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-bold shadow-lg"
        >
          ▶ Start
        </button>
        <button
          onClick={pauseGame}
          className="bg-yellow-500 hover:bg-yellow-600 px-6 py-3 rounded-xl font-bold shadow-lg"
        >
          ⏸ Pause
        </button>
        <button
          onClick={resumeGame}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-bold shadow-lg"
        >
          🔁 Resume
        </button>
        <button
          onClick={resetGame}
          className="bg-red-700 hover:bg-red-800 px-6 py-3 rounded-xl font-bold shadow-lg"
        >
          🔄 Reset
        </button>
      </div>

      {/* Called numbers grid */}
      <div className="grid grid-cols-15 gap-2 mt-10 bg-black bg-opacity-30 p-6 rounded-2xl">
        {Array.from({ length: 75 }, (_, i) => i + 1).map((num) => {
          const isCalled = calledNumbers.includes(num);
          const isCurrent = num === currentNumber;
          const letter =
            num <= 15
              ? "B"
              : num <= 30
              ? "I"
              : num <= 45
              ? "N"
              : num <= 60
              ? "G"
              : "O";

          return (
            <div
              key={num}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                isCurrent
                  ? "bg-green-400 text-black ring-4 ring-yellow-300 animate-bounce"
                  : isCalled
                  ? "bg-gray-600 text-white"
                  : "bg-gray-300 text-black"
              }`}
            >
              {letter}
              {num}
            </div>
          );
        })}
      </div>
    </div>
  );
}
