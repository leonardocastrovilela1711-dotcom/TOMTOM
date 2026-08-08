const question = document.getElementById("question");
const answer = document.getElementById("answer");
const yes = document.getElementById("yes");
const no = document.getElementById("no");
const again = document.getElementById("again");
const counter = document.getElementById("counter");

let clicks = 0;

function reveal() {
  clicks++;
  counter.textContent = `Cliques: ${clicks}`;

  document.body.classList.add("flash");

  setTimeout(() => {
    question.classList.add("hidden");
    answer.classList.remove("hidden");
    document.body.classList.remove("flash");
  }, 180);
}

yes.addEventListener("click", reveal);
no.addEventListener("click", reveal);

again.addEventListener("click", () => {
  answer.classList.add("hidden");
  question.classList.remove("hidden");
});

// No mobile: mantém o botão funcionando normalmente.
// No desktop, ele dá uma pequena escapada para aumentar a zoeira.
no.addEventListener("mouseenter", () => {
  if (window.innerWidth > 700) {
    const x = Math.random() * 80 - 40;
    const y = Math.random() * 40 - 20;
    no.style.transform = `translate(${x}px, ${y}px)`;
  }
});

no.addEventListener("mouseleave", () => {
  no.style.transform = "";
});


// Macacos flutuando no fundo 🐒🙈🙉🙊
const monkeyLayer = document.getElementById("monkeys");
const monkeyEmojis = ["🐒", "🙈", "🙉", "🙊"];

for (let i = 0; i < 22; i++) {
  const monkey = document.createElement("span");
  monkey.className = "monkey";
  monkey.textContent = monkeyEmojis[i % monkeyEmojis.length];

  monkey.style.left = `${Math.random() * 100}%`;
  monkey.style.setProperty("--duration", `${7 + Math.random() * 10}s`);
  monkey.style.setProperty("--delay", `${-Math.random() * 14}s`);
  monkey.style.setProperty("--drift1", `${-80 + Math.random() * 160}px`);
  monkey.style.setProperty("--drift2", `${-120 + Math.random() * 240}px`);
  monkey.style.setProperty("--drift3", `${-100 + Math.random() * 200}px`);
  monkey.style.setProperty("--drift4", `${-150 + Math.random() * 300}px`);

  monkeyLayer.appendChild(monkey);
}
