const cards = [
  { rank: "A", name: "Es", id: "ace" },
  { rank: "2", name: "To", id: "two" },
  { rank: "3", name: "Tre", id: "three" },
  { rank: "4", name: "Fire", id: "four" },
  { rank: "5", name: "Fem", id: "five" },
  { rank: "6", name: "Seks", id: "six" },
  { rank: "7", name: "Syv", id: "seven" },
  { rank: "8", name: "Otte", id: "eight" },
  { rank: "9", name: "Ni", id: "nine" },
  { rank: "10", name: "Ti", id: "ten" },
  { rank: "J", name: "Knægt", id: "jack" },
  { rank: "Q", name: "Dame", id: "queen" },
  { rank: "K", name: "Konge", id: "king" },
];

const extraGames = [
  { name: "Brud på cirklen", id: "circle-break" },
  { name: "Væltet bunke", id: "fallen-pile" },
  { name: "Slut spil", id: "end-game" },
];

const app = document.querySelector("#app");

function setPage(page) {
  window.location.hash = page;
}

function renderIntro() {
  app.innerHTML = `
    <section class="intro-screen">
      <div class="intro-content">
        <p class="eyebrow">Get ready for a</p>
        <h1 class="intro-logo">
          <img src="images/Game_Changer_logo.svg.webp" alt="Game Changer">
        </h1>
        <button class="primary-button" id="start-show" type="button">Start showet</button>
      </div>
    </section>
    <dialog class="video-overlay" id="video-overlay" aria-label="Introvideo">
      <div class="video-overlay-content">
        <button class="overlay-close" id="close-video" type="button" aria-label="Luk video">×</button>
        <video class="intro-video" id="intro-video" playsinline controls preload="none">
          <source src="intro.mp4" type="video/mp4">
        </video>
        <p class="video-note" id="video-note" hidden></p>
        <button class="primary-button" id="continue-show" type="button">Videre til spilhubben</button>
      </div>
    </dialog>
  `;

  const video = document.querySelector("#intro-video");
  const note = document.querySelector("#video-note");
  const startButton = document.querySelector("#start-show");
  const overlay = document.querySelector("#video-overlay");
  const closeButton = document.querySelector("#close-video");
  const continueButton = document.querySelector("#continue-show");

  video.addEventListener("error", () => {
    note.hidden = false;
    note.textContent = "Introvideoen kunne ikke indlæses. Tilføj intro.mp4, eller fortsæt til spilhubben.";
  });

  startButton.addEventListener("click", async () => {
    overlay.showModal();
    note.hidden = true;
    video.muted = false;
    try {
      await video.play();
    } catch {
      note.hidden = false;
      note.textContent = "Videoen kunne ikke starte. Kontrollér intro.mp4, eller fortsæt til spilhubben.";
    }
  });

  closeButton.addEventListener("click", () => overlay.close());
  overlay.addEventListener("close", () => video.pause());
  continueButton.addEventListener("click", () => {
    video.pause();
    overlay.close();
    setPage("hub");
  });
}

function renderHub() {
  app.innerHTML = `
    <section class="screen">
      <nav class="card-grid" aria-label="Vælg et spillekort">
        ${cards.map((card) => `
          <button class="hub-button" type="button" data-page="card/${card.id}" aria-label="Åbn ${card.name}">
            <span class="card-rank" aria-hidden="true">${card.rank}</span>
          </button>
        `).join("")}
      </nav>
      <div class="more-wrap">
        <div class="more-menu" id="more-menu" hidden>
          ${extraGames.map((game) => `
            <button class="more-option" type="button" data-page="extra/${game.id}">${game.name}</button>
          `).join("")}
          <button class="more-option" type="button" data-page="start">Tilbage til start</button>
        </div>
        <button class="more-button" type="button" id="more-button" aria-label="Flere spil" aria-expanded="false" aria-controls="more-menu">⋮</button>
      </div>
    </section>
  `;

  app.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => setPage(button.dataset.page));
  });

  const moreButton = document.querySelector("#more-button");
  const menu = document.querySelector("#more-menu");
  moreButton.addEventListener("click", () => {
    const expanded = moreButton.getAttribute("aria-expanded") === "true";
    moreButton.setAttribute("aria-expanded", String(!expanded));
    menu.hidden = expanded;
  });
}

function renderPlaceholder(title, category) {
  app.innerHTML = `
    <section class="screen placeholder-screen">
      <article class="placeholder-card">
        <p class="eyebrow">${category}</p>
        <h1>${title}</h1>
        <p class="page-copy">Denne side er klar til spillets indhold. Beskriv senere, hvad der skal ske her.</p>
      </article>
      <button class="back-button" type="button">← Tilbage til spilhub</button>
    </section>
  `;

  document.querySelector(".back-button").addEventListener("click", () => setPage("hub"));
}

function render() {
  const route = window.location.hash.slice(1);
  if (!route || route === "start") {
    renderIntro();
    return;
  }
  if (route === "hub") {
    renderHub();
    return;
  }

  const [type, id] = route.split("/");
  if (type === "card") {
    const card = cards.find((item) => item.id === id);
    if (card) {
      renderPlaceholder(card.name, "Kortspil");
      return;
    }
  }
  if (type === "extra") {
    const game = extraGames.find((item) => item.id === id);
    if (game) {
      renderPlaceholder(game.name, "Ekstra spil");
      return;
    }
  }
  setPage("start");
}

window.addEventListener("hashchange", render);
render();
