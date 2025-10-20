const socket = io("http://localhost:4000");

const serverStatus = document.getElementById("server-status");
const playerCount = document.getElementById("player-count");
const prizeDisplay = document.getElementById("prize");
const winnerDisplay = document.getElementById("winner");
const currentNumber = document.getElementById("current-number");
const calledNumbersDiv = document.getElementById("called-numbers");
const claimBtn = document.getElementById("claim-btn");
const newBtn = document.getElementById("new-btn");
const bingoCardDiv = document.getElementById("bingo-card");

let bingoCard = [];
let calledNumbers = [];
let playerName = "Player_" + Math.floor(Math.random() * 1000);

// ✅ Create Bingo Card
function generateCard() {
  const card = [];
  const ranges = {
    B: [1, 15],
    I: [16, 30],
    N: [31, 45],
    G: [46, 60],
    O: [61, 75],
  };

  const letters = Object.keys(ranges);
  bingoCardDiv.innerHTML = "";

  letters.forEach((letter, colIndex) => {
    const [start, end] = ranges[letter];
    const nums = Array.from({ length: 15 }, (_, i) => i + start);
    const selected = [];

    while (selected.length < 5) {
      const rand = nums.splice(Math.floor(Math.random() * nums.length), 1)[0];
      selected.push(`${letter}${rand}`);
    }

    selected.forEach((num, rowIndex) => {
      if (!card[rowIndex]) card[rowIndex] = [];
      card[rowIndex][colIndex] = num;

      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.innerText = num;
      bingoCardDiv.appendChild(cell);
    });
  });

  // Free center space
  const center = bingoCardDiv.children[12];
  center.innerText = "★";
  center.classList.add("marked");
  card[2][2] = "FREE";

  bingoCard = card;
}

generateCard();

// ✅ Handle Socket events
socket.on("connect", () => {
  serverStatus.textContent = "Connected ✅";
});

socket.on("playersUpdate", (count) => {
  playerCount.textContent = count;
});

socket.on("prizeUpdated", (amount) => {
  prizeDisplay.textContent = amount;
});

socket.on("bingoWinner", ({ winner, prize }) => {
  winnerDisplay.textContent = `${winner} 🏆 (${prize} ETB)`;
});

socket.on("invalidBingo", (msg) => {
  alert(msg);
});

// ✅ Number called
socket.on("numberCalled", ({ currentNumber: num, calledNumbers: all }) => {
  currentNumber.textContent = num;
  calledNumbers = all;

  // Play voice like "B 12"
  const utter = new SpeechSynthesisUtterance(num.replace(/([A-Z])/, "$1 "));
  utter.rate = 0.9;
  speechSynthesis.speak(utter);

  calledNumbersDiv.innerHTML = all.join(" ");
});

// ✅ Buttons
claimBtn.onclick = () => {
  socket.emit("claimBingo", { playerName, card: bingoCard });
};

newBtn.onclick = () => {
  generateCard();
};

// ✅ Initial state
socket.on("gameState", (state) => {
  playerCount.textContent = state.playersConnected;
  prizeDisplay.textContent = state.prize;
  winnerDisplay.textContent = state.winner || "--";
  calledNumbers = state.calledNumbers;
  if (state.currentNumber)
    currentNumber.textContent = state.currentNumber;
});
