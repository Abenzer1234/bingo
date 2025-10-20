// CommonJS module: validates 5x5 bingo card (0 or "FREE" equals free)
function allIncluded(arr, calledSet) {
  return arr.every((v) => v === 0 || v === "FREE" || calledSet.has(v));
}

function checkBingo(card, calledNumbers) {
  const calledSet = new Set(calledNumbers);
  const size = 5;

  // rows
  for (let r = 0; r < size; r++) {
    if (allIncluded(card[r], calledSet)) return true;
  }

  // columns
  for (let c = 0; c < size; c++) {
    const col = [];
    for (let r = 0; r < size; r++) col.push(card[r][c]);
    if (allIncluded(col, calledSet)) return true;
  }

  // main diagonal
  const diag1 = [];
  for (let i = 0; i < size; i++) diag1.push(card[i][i]);
  if (allIncluded(diag1, calledSet)) return true;

  // other diagonal
  const diag2 = [];
  for (let i = 0; i < size; i++) diag2.push(card[i][size - 1 - i]);
  if (allIncluded(diag2, calledSet)) return true;

  return false;
}

module.exports = { checkBingo };
