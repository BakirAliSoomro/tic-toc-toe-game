const boxes = document.querySelectorAll(".box");
const resetbtn = document.querySelector("#reset-btn");
const msgcontainer = document.querySelector("#msg-container");
const msg = document.querySelector("#msg");
const gamebtn = document.querySelector("#new-game");
let turno = true;

let winningpattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const resetgame = () => {
  turno = true;
  enableboxes();
  msgcontainer.classList.add("hide");
};

const showwinner = (winner) => {
  msg.innerText = `Congratulations the winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disableboxes();
};

const drawmatch = () => {
  msg.innerText = `match draw`;
  msgcontainer.classList.remove("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turno) {
      box.innerText = "O";
      turno = false;
    } else {
      box.innerText = "X";
      turno = true;
    }
    box.disabled = true;
    checkwinner();
  });
});
const disableboxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableboxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const checkwinner = () => {
  for (let pattern of winningpattern) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;
    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showwinner(pos1);
        return;
      }
    }
  }
  if (Array.from(boxes).every((box) => box.innerText !== "")) {
    drawmatch();
  }
};
resetbtn.addEventListener("click", resetgame);
gamebtn.addEventListener("click", resetgame);
