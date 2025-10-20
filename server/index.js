import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(express.static("public"));
app.use(express.json());

// --- Game State ---
let calledNumbers = [];
let currentNumber = null;
let bingoLetters = ["B", "I", "N", "G", "O"];
let prize = 1000; // 💰 Starting prize
let gameInterval = null;
let playersConnected = 0;
let winner = null;

// --- Socket Events ---
io.on("connection", (socket) => {
  playersConnected++;
  console.log(`✅ Player connected (${playersConnected} total)`);

  socket.emit("gameState", {
    currentNumber,
    calledNumbers,
    prize,
    winner,
    playersConnected,
  });

  socket.on("claimBingo", ({ playerName, card }) => {
    console.log(`🎉 ${playerName} claimed Bingo! Checking...`);

    const isValid = checkBingo(card, calledNumbers);

    if (isValid && !winner) {
      winner = playerName;
      console.log(`🏆 Valid Bingo! Winner: ${playerName}`);
      io.emit("bingoWinner", { winner, prize });
      clearInterval(gameInterval);
    } else {
      console.log(`🚫 False Bingo claimed by ${playerName}`);
      socket.emit("invalidBingo", "❌ Not a valid Bingo!");
    }
  });

  socket.on("disconnect", () => {
    playersConnected--;
    console.log(`❌ Player disconnected (${playersConnected} total)`);
    io.emit("playersUpdate", playersConnected);
  });
});

// --- Bingo Check Logic ---
function checkBingo(card, calledNumbers) {
  const calledSet = new Set(calledNumbers);

  // Convert all values to strings (like "B12")
  const isCalled = (cell) => calledSet.has(cell);

  // Check rows
  for (let row of card) {
    if (row.every(isCalled)) return true;
  }

  // Check columns
  for (let c = 0; c < 5; c++) {
    if (card.every((r) => isCalled(r[c]))) return true;
  }

  // Check diagonals
  if (card.every((r, i) => isCalled(r[i]))) return true;
  if (card.every((r, i) => isCalled(r[4 - i]))) return true;

  return false;
}

// --- Number Calling Logic ---
function startGame() {
  const allNumbers = Array.from({ length: 75 }, (_, i) => i + 1);
  calledNumbers = [];
  currentNumber = null;
  winner = null;

  clearInterval(gameInterval);

  gameInterval = setInterval(() => {
    if (winner) {
      clearInterval(gameInterval);
      return;
    }

    if (allNumbers.length === 0) {
      io.emit("gameOver");
      clearInterval(gameInterval);
      return;
    }

    const randomIndex = Math.floor(Math.random() * allNumbers.length);
    const num = allNumbers.splice(randomIndex, 1)[0];
    const letter = bingoLetters[Math.floor((num - 1) / 15)];
    currentNumber = `${letter}${num}`;
    calledNumbers.push(currentNumber);

    console.log("🎱 Called:", currentNumber);

    io.emit("numberCalled", {
      currentNumber,
      calledNumbers,
      playersConnected,
    });
  }, 5000);
}

function pauseGame() {
  clearInterval(gameInterval);
}

function resetGame() {
  calledNumbers = [];
  currentNumber = null;
  winner = null;
  clearInterval(gameInterval);
  io.emit("resetGame");
}

// --- REST Endpoints ---
app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/public/index.html");
});

app.get("/start", (req, res) => {
  startGame();
  res.send("✅ Game started");
});

app.get("/pause", (req, res) => {
  pauseGame();
  res.send("⏸️ Game paused");
});

app.get("/reset", (req, res) => {
  resetGame();
  res.send("🔁 Game reset");
});

app.get("/setPrize/:amount", (req, res) => {
  prize = parseInt(req.params.amount);
  io.emit("prizeUpdated", prize);
  res.send(`💰 Prize updated to ${prize}`);
});

// --- Start Server ---
server.listen(4000, () => {
  console.log("🎱 Bingo Server Running on http://localhost:4000");
});
