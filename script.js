const yesBtn = document.getElementById("yesBtn");
const noBtn  = document.getElementById("noBtn");
const gifEl  = document.getElementById("gif");
const hint   = document.getElementById("hint");
const title  = document.getElementById("title");

let step = 0;

// Fixed name on start page
title.textContent = "Anagha, quick question… 👀";

// Keep this line ONLY on the start page (initial load)
hint.textContent = "No pressure. But also… some pressure.";

const messages = [
  "Wait… what? 🤨",
  "Are you suuuure?",
  "This feels like a terrible choice 😬",
  "I’m not mad. Just disappointed.",
  "Okay okay 😌 restarting in 3… 2… 1…"
];

const gifs = [
  "./mimi-ask.gif",
  "./mimi-sad.gif",
  "./mimi-cry.gif"
];

function applyButtonScaling(nextStep) {
  // YES grows
  const yesFont = Math.min(18 + nextStep * 18, 110);
  const yesW = Math.min(120 + nextStep * 95, 520);
  const yesH = Math.min(44 + nextStep * 42, 300);

  yesBtn.style.fontSize = `${yesFont}px`;
  yesBtn.style.width = `${yesW}px`;
  yesBtn.style.height = `${yesH}px`;

  // NO shrinks
  const noScale = Math.max(1 - nextStep * 0.15, 0.35); // down to 35%
  noBtn.style.transform = `scale(${noScale})`;

  // also reduce padding a bit so it *feels* smaller
  const padY = Math.max(10 - nextStep * 1.2, 4);
  const padX = Math.max(18 - nextStep * 2.0, 8);
  noBtn.style.padding = `${padY}px ${padX}px`;
}

noBtn.onclick = () => {
  // After first click, never show the pressure line again
  hint.textContent = "";

  // Last step -> countdown reset
  if (step === messages.length - 1) {
    noBtn.textContent = messages[step];
    hint.textContent = "Restarting… ⏳";
    setTimeout(() => location.reload(), 1500);
    return;
  }

  // Update NO text + GIF
  noBtn.textContent = messages[step];
  gifEl.src = gifs[Math.min(step, gifs.length - 1)];

  // IMPORTANT: compute the next step first so scaling actually changes immediately
  const nextStep = step + 1;
  applyButtonScaling(nextStep);

  step = nextStep;
};

yesBtn.onclick = () => {
  location.href = "yes.html";
};
