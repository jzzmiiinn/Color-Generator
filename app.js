const box = document.getElementById("color-box");
const code = document.getElementById("color-code");
const generate = document.getElementById("generate-btn");
const copy = document.getElementById("copy-btn");

const characters = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
];

function generateColor() {
  let color = "#";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    const randomCharacter = characters[randomIndex];
    color += randomCharacter;
  }
  return color;
}

function updateColor() {
  const color = generateColor();
  box.style.backgroundColor = color;
  code.innerText = color;
  localStorage.setItem("color", color);
}

const savedColor = localStorage.getItem("color");

if (savedColor) {
  box.style.backgroundColor = savedColor;
  code.textContent = savedColor;
} else {
  updateColor();
}

generate.addEventListener("click", updateColor);

copy.addEventListener("click", () => {
  navigator.clipboard.writeText(code.innerText);
  alert("HEX code copied!!!");
});
