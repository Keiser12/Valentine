const buttons = document.querySelectorAll(".btn.option");
const wa = document.getElementById("wa");
const cal = document.getElementById("calendar");

const YOUR_NUMBER = "919167034650"; // <-- REPLACE with your number

let selected = buttons[0].dataset.slot;
buttons[0].classList.add("active");

function updateLinks() {
  const msg =
    "Yesss 💘 I'm your Valentine!\n" +
    "Let’s do " + selected + " 😌";

  wa.href = `https://wa.me/${YOUR_NUMBER}?text=${encodeURIComponent(msg)}`;

  cal.href =
    `https://calendar.google.com/calendar/render?action=TEMPLATE` +
    `&text=${encodeURIComponent("Valentine Date 💘")}` +
    `&details=${encodeURIComponent("Date & time: " + selected)}`;
}

buttons.forEach(btn => {
  btn.onclick = () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selected = btn.dataset.slot;
    updateLinks();
  };
});

updateLinks();
