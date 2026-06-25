const memories = [
  {
    title: "Nuestra primera conversación",
    text: "Quizás para ti fue una conversación normal. Para mí fue el inicio de algo especial, como entrar en un mundo completamente diferente.",
  },
  {
    title: "Cuando empecé a verte diferente",
    text: "Hubo un momento donde dejaste de ser una persona más y empezaste a marcar una diferencia en mi corazón.",
  },
  {
    title: "Esa vez que me hiciste sonreír",
    text: "Probablemente ni lo recuerdes, pero yo sí. Y de la cara de idiota que le hice... o bueno, que todavía le hago al celular.",
  },
  {
    title: "Las idas y vueltas",
    text: "Pasó el tiempo, nos alejamos, cambiaron muchas cosas, pero aquí seguimos después de 5 años.",
  },
  {
    title: "Cuando me preocupé por ti",
    text: "Fue ahí cuando entendí cuánto me importabas. Lo único que quería era verte bien y con una sonrisa.",
  },
  {
    title: "Lo que aprendí de ti",
    text: "Aprendí que algunas personas dejan huellas sin darse cuenta, y tú dejaste marcado este corazoncito jajaja.",
  },
  {
    title: "Por qué sigo aquí",
    text: "Porque después de todo este tiempo sigues siendo especial y porque, aunque pasen los años, sigues siendo el amor de mi vida.",
  },
  {
    title: "La última estrella ✨",
    text: "Gracias por llegar hasta acá y recorrer una pequeña parte de nuestra historia🧡",
  },
];

const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");
const constellation = document.getElementById("constellation");

const modal = document.getElementById("modal");
const memoryTitle = document.getElementById("memoryTitle");
const memoryText = document.getElementById("memoryText");
const closeBtn = document.getElementById("closeBtn");

const letter = document.getElementById("letter");
const finalMessage = document.getElementById("finalMessage");
const finalText = document.getElementById("finalText");

const stars = document.querySelectorAll(".star");
const svg = document.getElementById("connections");

let currentIndex = 0;
const lines = [];

/* ==========================
   ESTRELLAS DE FONDO
========================== */

const bgContainer = document.getElementById("background-stars");

for (let i = 0; i < 200; i++) {
  const star = document.createElement("div");

  star.classList.add("bg-star");

  const size = Math.random() * 3 + 1;

  star.style.width = `${size}px`;
  star.style.height = `${size}px`;

  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;

  star.style.animationDelay = `${Math.random() * 5}s`;

  bgContainer.appendChild(star);
}

/* ==========================
   INICIO
========================== */

startBtn.addEventListener("click", () => {
  welcome.classList.add("hidden");
  constellation.classList.remove("hidden");

  drawConnections();
});

/* ==========================
   SOLO PRIMERA ESTRELLA
========================== */

stars.forEach((star, index) => {
  if (index !== 0) {
    star.style.display = "none";
  }
});

/* ==========================
   ABRIR RECUERDOS
========================== */

stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    memoryTitle.textContent = memories[index].title;
    memoryText.textContent = memories[index].text;

    modal.classList.remove("hidden");
  });
});

/* ==========================
   CONTINUAR
========================== */

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");

  if (currentIndex < stars.length - 1) {
    currentIndex++;

    stars[currentIndex].style.display = "block";

    drawConnections();

    if (lines[currentIndex - 1]) {
      animateLine(lines[currentIndex - 1]);
    }
  } else {
    showFinalSequence();
  }
});

/* ==========================
   DIBUJAR CONEXIONES
========================== */

function drawConnections() {
  svg.innerHTML = "";
  lines.length = 0;

  const visibleStars = [...stars].filter(
    (star) => star.style.display !== "none",
  );

  for (let i = 0; i < visibleStars.length - 1; i++) {
    const s1 = visibleStars[i];
    const s2 = visibleStars[i + 1];

    const r1 = s1.getBoundingClientRect();
    const r2 = s2.getBoundingClientRect();

    const svgRect = svg.getBoundingClientRect();

    const x1 = r1.left + r1.width / 2 - svgRect.left;
    const y1 = r1.top + r1.height / 2 - svgRect.top;

    const x2 = r2.left + r2.width / 2 - svgRect.left;
    const y2 = r2.top + r2.height / 2 - svgRect.top;

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");

    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);

    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);

    line.classList.add("connection-line");

    if (i < currentIndex) {
      line.classList.add("active");
    }

    svg.appendChild(line);
    lines.push(line);
  }
}

/* ==========================
   RESPONSIVE
========================== */

window.addEventListener("resize", drawConnections);

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function showFinalSequence() {
  constellation.classList.add("hidden");

  finalMessage.classList.remove("hidden");

  finalText.textContent = "A veces las estrellas parecen desconectadas...";

  await wait(2500);

  finalText.textContent = "Hasta que alguien dibuja las líneas entre ellas.";

  await wait(2500);

  finalText.textContent = "Y entonces todo empieza a tener sentido.";

  await wait(3500);

  finalMessage.classList.add("hidden");

  letter.classList.remove("hidden");

  setTimeout(() => {
    letter.classList.add("show");
  }, 100);
}

function animateLine(line) {
  const length = line.getTotalLength();

  line.style.strokeDasharray = length;
  line.style.strokeDashoffset = length;

  line.classList.add("active");

  line.animate(
    [
      {
        strokeDashoffset: length,
      },
      {
        strokeDashoffset: 0,
      },
    ],
    {
      duration: 1200,
      easing: "ease-in-out",
      fill: "forwards",
    },
  );
}
