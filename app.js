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
  { rank: "JOKER", name: "Joker", id: "joker" },
];

const extraGames = [
  { name: "Brud på cirklen", id: "circle-break" },
  { name: "Væltet bunke", id: "fallen-pile" },
  { name: "Slut spil", id: "end-game" },
];

const jokerMinigames = [
  { name: "Minigame A", id: "hold-pa-terningerne", title: "Hold på terningerne", image: "dicepng.png", alt: "Terninger" },
  { name: "Minigame B", id: "imagine", title: "Imagine", image: "imagine.jpeg", alt: "Imagine" },
];

const acePage = {
  title: "Vælg 1",
  image: "pick_1.jpeg",
  alt: "Vælg 1",
  nextPage: "minigame/mandarin",
};

const twoPage = {
  image: "allInThisTogether.gif",
  alt: "All in this together",
  nextPage: "memes/danish",
  pageClass: "together-screen",
};

const threePage = {
  image: "allInThisTogether.gif",
  alt: "All in this together",
  nextPage: "activity/snowboarding",
  pageClass: "together-screen",
};

const fourPage = {
  title: "Vælg 1",
  image: "pick_1.jpeg",
  alt: "Vælg 1",
  nextPage: "activity/who-are-you",
};

const fivePage = {
  title: "Vælg 1",
  image: "pick_1.jpeg",
  alt: "Vælg 1",
  nextPage: "activity/panic-countdown",
};

const sixPage = {
  title: "Vælg 2",
  image: "pick_2.jpeg",
  alt: "Vælg 2",
  nextPage: "activity/beerpong",
};

const sevenPage = {
  image: "allInThisTogether.gif",
  alt: "All in this together",
  nextPage: "activity/dba-quiz",
  pageClass: "together-screen",
};

const eightPage = {
  id: "hiding-eight",
  title: "Fandt du mig?!",
  image: "hiding.gif",
  alt: "En gemt otter",
  popupMessage: "Du fandt en 8'er! Det giver 3 point!",
};

const ninePage = {
  image: "allInThisTogether.gif",
  alt: "All in this together",
  nextPage: "activity/theme-game",
  pageClass: "together-screen",
};

const tenPage = {
  title: "Vælg 1",
  image: "pick_1.jpeg",
  alt: "Vælg 1",
  nextPage: "activity/kims-game",
};

const jackPage = {
  title: "Vælg 1",
  image: "pick_1.jpeg",
  alt: "Vælg 1",
  nextPage: "activity/maze-run",
};

const kingIntroPage = {
  image: "you.jpeg",
  alt: "You",
  nextPage: "activity/king-rule",
};

const queenIntroPage = {
  image: "you.jpeg",
  alt: "You",
  nextPage: "activity/queen",
};

const queenJailPage = {
  id: "queen-jail",
  title: "Tre ture i træk, og så ryger du i fængsel\n– det koster 3 point.",
  image: "jail.webp",
  alt: "Fængsel",
  pageClass: "queen-jail-screen",
};

const beerpongPage = {
  id: "beerpong",
  title: "Beer pong!",
  image: "beerpong.png",
  alt: "Beer pong",
};

const whoAreYouPage = {
  id: "who-are-you",
  title: "Who are you?",
  image: "WhoAreYou.gif",
  alt: "Who are you?",
};

const themeGamePage = {
  id: "theme-game",
  title: "Temaleg - med et twist",
  image: "brainstorm.jpeg",
  alt: "Brainstorm",
};

const kimsGamePage = {
  id: "kims-game",
  title: "Kimsleg",
  image: "kims.jpg",
  alt: "Kimsleg",
  points: ["0-3 = -1", "4-6 = 1", "7-9 = 2", "10 = 3"],
};

const mazeRunPage = {
  id: "maze-run",
  title: "Run the maze!",
  image: "maze.gif",
  alt: "Maze",
  externalLink: "https://minigames.dropout.tv/game/survive-the-maze",
  description: "Kom så langt gennem labyrinten som muligt – du har 5 liv.",
  points: ["Niveau 1: −1 point", "Niveau 2: 1 point", "Niveau 3: 2 point", "Gennemført: 4 point"],
};

const snowboardingPage = {
  id: "snowboarding",
  title: "Snowboarding",
  image: "snowboard.webp",
  alt: "Snowboarding",
  externalLink: "https://minigames.dropout.tv/game/snowboard-the-best",
  description: "Ét forsøg hver.",
  points: [
    "Bedste resultat: 2 point.",
    "Næstbedste resultat: 1 point.",
    "Sidstepladsen: −1 point.",
    "1 bonuspoint for at slå MrWenis.",
  ],
};

const mandarinPage = {
  id: "mandarin",
  title: "Skræl en mandarin",
  image: "mandarin.jpeg",
  alt: "Mandarin",
  popupMessage: "Du skrællede mandarinen i én skræl! Du har reddet en sømand. Du får 3 point!",
};

const app = document.querySelector("#app");
const currentTime = document.querySelector("#current-time");
const cardSlideSound = new Audio("sounds/Game Changer Slide Sound.wav");
let panicCountdownTimer = null;
let queenStreak = 0;
const houseRulesStorageKey = "game-changer-house-rules";

function updateCurrentTime() {
  const now = new Date();
  currentTime.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function playCardSlideSound() {
  cardSlideSound.currentTime = 0;
  cardSlideSound.play().catch((error) => {
    console.error("Could not play the card selection sound.", error);
  });
}

function setPage(page) {
  stopPanicCountdown();
  window.location.hash = page;
}

function selectCard(cardId) {
  queenStreak = 0;
  setPage(`card/${cardId}`);
}

function selectQueenCard(cardId) {
  if (cardId !== "queen") {
    queenStreak = 0;
    setPage(`card/${cardId}`);
    return;
  }

  queenStreak += 1;
  if (queenStreak === 2) {
    queenStreak = 0;
    setPage("activity/queen-jail");
    return;
  }

  setPage("card/queen");
}

function loadHouseRule() {
  const savedRule = window.localStorage.getItem(houseRulesStorageKey);
  if (savedRule === null) {
    return "";
  }

  const storedValue = JSON.parse(savedRule);
  if (typeof storedValue === "string") {
    return storedValue;
  }
  if (Array.isArray(storedValue) && storedValue.every((rule) => typeof rule === "string")) {
    return storedValue.length > 0 ? storedValue[storedValue.length - 1] : "";
  }
  throw new Error("The saved rule is not in the expected format.");
}

function describeError(error) {
  return error instanceof Error ? error.message : String(error);
}

function stopPanicCountdown() {
  if (panicCountdownTimer !== null) {
    window.clearInterval(panicCountdownTimer);
    panicCountdownTimer = null;
  }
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
    if (typeof video.requestFullscreen === "function") {
      video.requestFullscreen().catch(() => {
        note.hidden = false;
        note.textContent = "Fuld skærm kunne ikke aktiveres. Brug videoens fuldskærmsknap.";
      });
    } else {
      note.hidden = false;
      note.textContent = "Fuld skærm understøttes ikke. Brug videoens fuldskærmsknap.";
    }
    try {
      await video.play();
    } catch {
      note.hidden = false;
      note.textContent = "Videoen kunne ikke starte. Kontrollér intro.mp4, eller fortsæt til spilhubben.";
    }
  });

  closeButton.addEventListener("click", () => overlay.close());
  overlay.addEventListener("close", () => {
    video.pause();
    if (document.fullscreenElement === video) {
      document.exitFullscreen().catch(() => {
        note.hidden = false;
        note.textContent = "Tryk Esc for at afslutte fuld skærm.";
      });
    }
  });
  video.addEventListener("ended", () => {
    if (document.fullscreenElement === video) {
      document.exitFullscreen().catch(() => {
        note.hidden = false;
        note.textContent = "Tryk Esc for at afslutte fuld skærm.";
      });
    }
  });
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
          <button class="hub-button${card.id === "joker" ? " joker-button" : ""}" type="button" data-page="card/${card.id}" aria-label="Åbn ${card.name}">
            <span class="card-rank${card.id === "joker" ? " joker-rank" : ""}" aria-hidden="true">${card.rank}</span>
          </button>
        `).join("")}
      </nav>
      <section class="house-rules" id="house-rules" aria-labelledby="house-rules-title" hidden>
        <h2 id="house-rules-title">Kongeregel</h2>
        <p class="house-rule-text" id="house-rule-text"></p>
      </section>
      <p class="house-rules-error" id="house-rules-error" role="status" hidden></p>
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

  const houseRuleText = app.querySelector("#house-rule-text");
  const houseRules = app.querySelector("#house-rules");
  const rulesError = app.querySelector("#house-rules-error");
  try {
    const rule = loadHouseRule();
    houseRules.hidden = rule.length === 0;
    if (rule) {
      houseRuleText.textContent = rule;
    }
  } catch (error) {
    rulesError.textContent = `Kongereglen kunne ikke indlæses: ${describeError(error)}`;
    rulesError.hidden = false;
  }

  app.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      const [type, id] = button.dataset.page.split("/");
      if (type === "card") {
        playCardSlideSound();
        if (id !== "joker") {
          selectCard(id);
          return;
        }
      }
      setPage(button.dataset.page);
    });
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

function renderJokerMinigames() {
  app.innerHTML = `
    <section class="screen minigame-screen">
      <h1>Minigames</h1>
      <nav class="minigame-choices" aria-label="Vælg et minigame">
        ${jokerMinigames.map((game) => `
          <button class="minigame-choice" type="button" data-page="minigame/${game.id}">${game.name}</button>
        `).join("")}
      </nav>
      <button class="back-button" type="button" data-page="hub">← Tilbage til spilhub</button>
    </section>
  `;

  app.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("minigame-choice")) {
        playCardSlideSound();
      }
      setPage(button.dataset.page);
    });
  });
}

function renderMinigame(game) {
  app.innerHTML = `
    <section class="screen minigame-screen${game.pageClass ? ` ${game.pageClass}` : ""}">
      <article class="minigame-detail">
        ${game.title ? `<h1>${game.title}</h1>` : ""}
        ${game.nextPage ? `
          <button class="minigame-image-button" type="button" data-page="${game.nextPage}" aria-label="Fortsæt">
            <img class="minigame-image" src="images/${game.image}" alt="${game.alt}">
          </button>
        ` : game.externalLink ? `
          <a class="minigame-image-button" href="${game.externalLink}" target="_blank" rel="noopener noreferrer" aria-label="Åbn spillet i en ny fane">
            <img class="minigame-image" src="images/${game.image}" alt="${game.alt}">
          </a>
        ` : game.popupMessage ? `
          <button class="minigame-image-button" type="button" id="open-result-dialog" aria-label="Vis resultat">
            <img class="minigame-image" src="images/${game.image}" alt="${game.alt}">
          </button>
        ` : `
          <img class="minigame-image" src="images/${game.image}" alt="${game.alt}">
        `}
        ${game.description ? `<p class="minigame-description">${game.description}</p>` : ""}
      </article>
      ${game.points ? `
        <details class="points-details">
          <summary>Pointværdier</summary>
          <ul>
            ${game.points.map((points) => `<li>${points}</li>`).join("")}
          </ul>
        </details>
      ` : ""}
      <button class="back-button" type="button">← Tilbage til spilhub</button>
    </section>
    ${game.popupMessage ? `
      <dialog class="result-dialog" id="result-dialog" aria-labelledby="result-message">
        <div class="result-dialog-content">
          <button class="overlay-close" id="close-result-dialog" type="button" aria-label="Luk">×</button>
          <p id="result-message">${game.popupMessage}</p>
        </div>
      </dialog>
    ` : ""}
  `;

  const imageButton = app.querySelector(".minigame-image-button");
  if (imageButton && game.nextPage) {
    imageButton.addEventListener("click", () => setPage(imageButton.dataset.page));
  }
  const resultDialog = app.querySelector("#result-dialog");
  if (imageButton && resultDialog) {
    imageButton.addEventListener("click", () => resultDialog.showModal());
    app.querySelector("#close-result-dialog").addEventListener("click", () => resultDialog.close());
  }
  app.querySelector(".back-button").addEventListener("click", () => setPage("hub"));
}

function renderKingRuleEntry() {
  let currentRule = "";
  let loadError = "";
  try {
    currentRule = loadHouseRule();
  } catch (error) {
    loadError = `Reglen kunne ikke indlæses: ${describeError(error)}`;
  }

  app.innerHTML = `
    <section class="screen minigame-screen">
      <h1>Lav en generel regel!</h1>
      <form class="house-rule-form" id="house-rule-form">
        <input id="house-rule-input" name="rule" type="text" aria-label="Generel regel" placeholder="Skriv en regel">
        <button class="primary-button" type="submit">Gem regel</button>
        <p class="house-rule-status" id="house-rule-status" role="status"></p>
      </form>
      <button class="back-button" type="button">← Tilbage til spilhub</button>
    </section>
  `;

  const form = app.querySelector("#house-rule-form");
  const input = app.querySelector("#house-rule-input");
  const status = app.querySelector("#house-rule-status");
  input.value = currentRule;
  status.textContent = loadError;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const rule = input.value.trim();
    try {
      if (rule) {
        window.localStorage.setItem(houseRulesStorageKey, JSON.stringify(rule));
        status.textContent = "Reglen er gemt og vises på spilhubben.";
      } else {
        window.localStorage.removeItem(houseRulesStorageKey);
        status.textContent = "Reglen er ryddet.";
      }
    } catch (error) {
      status.textContent = `Reglen kunne ikke gemmes: ${describeError(error)}`;
    }
  });
  app.querySelector(".back-button").addEventListener("click", () => setPage("hub"));
}

function renderQueenPage() {
  app.innerHTML = `
    <section class="screen minigame-screen queen-screen">
      <article class="minigame-detail">
        <h1>Du er en queen!</h1>
        <img class="minigame-image" src="images/queen.jpeg" alt="Queen">
      </article>
      <nav class="card-grid queen-card-grid" aria-label="Vælg et kort">
        ${cards.filter((card) => card.id !== "joker").map((card) => `
          <button class="hub-button" type="button" data-card-select="${card.id}" aria-label="Vælg ${card.name}">
            <span class="card-rank" aria-hidden="true">${card.rank}</span>
          </button>
        `).join("")}
      </nav>
      <button class="back-button" type="button">← Tilbage til spilhub</button>
    </section>
  `;

  app.querySelectorAll("[data-card-select]").forEach((button) => {
    button.addEventListener("click", () => {
      playCardSlideSound();
      selectQueenCard(button.dataset.cardSelect);
    });
  });
  app.querySelector(".back-button").addEventListener("click", () => setPage("hub"));
}

function renderDbaQuiz() {
  const dbaItems = [
    { image: "popcorn.png", alt: "Popcorn", price: "175 kr." },
    { image: "pc.png", alt: "PC", price: "23500 kr." },
    { image: "flexi.png", alt: "Flexi", price: "500 kr." },
    { image: "elg.png", alt: "Elg", price: "125 kr." },
    { image: "skeletor.png", alt: "Skeletor", price: "899 kr." },
    { image: "manual.png", alt: "Manual", price: "60 kr." },
  ];

  app.innerHTML = `
    <section class="screen minigame-screen dba-screen">
      <h1>DBA-quiz</h1>
      <img class="minigame-image dba-image" src="images/rich.webp" alt="Rig person med penge">
      <nav class="dba-list" aria-label="Vælg en DBA-vare">
        ${dbaItems.map((_, index) => {
          const number = index + 1;
          return `<button class="dba-number" type="button" data-item="${number}">${number}</button>`;
        }).join("")}
      </nav>
      <button class="back-button" type="button" data-page="hub">← Tilbage til spilhub</button>
    </section>
    <dialog class="dba-dialog" id="dba-dialog" aria-labelledby="dba-dialog-title">
      <div class="dba-dialog-content">
        <button class="overlay-close" id="close-dba-dialog" type="button" aria-label="Luk">×</button>
        <h2 id="dba-dialog-title"></h2>
        <img class="dba-popup-image" src="images/LoopDeLoop.webp" alt="Billede af DBA-vare">
        <button class="primary-button" id="show-dba-price" type="button">Vis pris</button>
        <p class="dba-price" id="dba-price" hidden>100 kr.</p>
      </div>
    </dialog>
  `;

  const dialog = app.querySelector("#dba-dialog");
  const dialogTitle = app.querySelector("#dba-dialog-title");
  const popupImage = app.querySelector(".dba-popup-image");
  const price = app.querySelector("#dba-price");

  app.querySelectorAll("[data-item]").forEach((button) => {
    button.addEventListener("click", () => {
      playCardSlideSound();
      const item = dbaItems[Number(button.dataset.item) - 1];
      dialogTitle.textContent = `DBA-vare ${button.dataset.item}`;
      popupImage.src = `images/${item.image}`;
      popupImage.alt = item.alt;
      price.textContent = item.price;
      price.hidden = true;
      dialog.showModal();
    });
  });
  app.querySelector("#show-dba-price").addEventListener("click", () => {
    price.hidden = false;
  });
  app.querySelector("#close-dba-dialog").addEventListener("click", () => dialog.close());
  app.querySelector(".back-button").addEventListener("click", () => setPage("hub"));
}

function renderDanishMemes() {
  app.innerHTML = `
    <section class="screen minigame-screen memes-screen">
      <h1>Danske memes</h1>
      <img class="minigame-image memes-image" src="images/memes.jpg" alt="Danske memes">
      <nav class="meme-list" aria-label="Vælg en dansk meme">
        ${Array.from({ length: 6 }, (_, index) => index + 1).map((number) => `
          <button class="meme-number" type="button" data-meme="${number}">${number}</button>
        `).join("")}
      </nav>
      <button class="back-button" type="button" data-page="hub">← Tilbage til spilhub</button>
    </section>
    <dialog class="meme-dialog" id="meme-dialog" aria-labelledby="meme-dialog-title">
      <div class="meme-dialog-content">
        <button class="overlay-close" id="close-meme-dialog" type="button" aria-label="Luk">×</button>
        <h2 id="meme-dialog-title"></h2>
        <video class="meme-video" id="meme-question-video" controls playsinline preload="metadata"></video>
        <p class="meme-video-note" id="meme-question-note" hidden></p>
        <button class="primary-button" id="show-meme-answer" type="button">Vis svar</button>
        <section class="meme-answer" id="meme-answer" hidden>
          <video class="meme-video" id="meme-answer-video" controls playsinline preload="metadata"></video>
          <p class="meme-video-note" id="meme-answer-note" hidden></p>
        </section>
      </div>
    </dialog>
  `;

  const dialog = app.querySelector("#meme-dialog");
  const questionVideo = app.querySelector("#meme-question-video");
  const answerVideo = app.querySelector("#meme-answer-video");
  const answerSection = app.querySelector("#meme-answer");
  const questionNote = app.querySelector("#meme-question-note");
  const answerNote = app.querySelector("#meme-answer-note");
  const answerButton = app.querySelector("#show-meme-answer");
  const dialogTitle = app.querySelector("#meme-dialog-title");
  const videoFolder = "videos/danske-memes";

  app.querySelectorAll("[data-meme]").forEach((button) => {
    button.addEventListener("click", () => {
      playCardSlideSound();
      const number = button.dataset.meme;
      const questionFile = `${videoFolder}/meme-${number}-question.mp4`;

      dialogTitle.textContent = `Dansk meme ${number}`;
      questionVideo.src = questionFile;
      questionNote.hidden = true;
      answerNote.hidden = true;
      answerSection.hidden = true;
      answerVideo.pause();
      answerVideo.removeAttribute("src");
      answerVideo.load();
      questionVideo.load();
      dialog.showModal();
    });
  });

  answerButton.addEventListener("click", () => {
    const number = dialogTitle.textContent.replace("Dansk meme ", "");
    const answerFile = `${videoFolder}/meme-${number}-answer.mp4`;

    answerSection.hidden = false;
    answerVideo.src = answerFile;
    answerVideo.load();
    answerSection.scrollIntoView({ block: "nearest" });
  });

  questionVideo.addEventListener("error", () => {
    questionNote.textContent = `Video mangler eller kunne ikke indlæses: ${questionVideo.getAttribute("src")}`;
    questionNote.hidden = false;
  });
  answerVideo.addEventListener("error", () => {
    answerNote.textContent = `Video mangler eller kunne ikke indlæses: ${answerVideo.getAttribute("src")}`;
    answerNote.hidden = false;
  });

  app.querySelector("#close-meme-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    questionVideo.pause();
    answerVideo.pause();
  });
  app.querySelector(".back-button").addEventListener("click", () => setPage("hub"));
}

function renderPanicCountdown() {
  app.innerHTML = `
    <section class="screen minigame-screen">
      <h1 class="countdown-display" id="countdown-display">5</h1>
      <div class="countdown-actions" id="countdown-actions" hidden>
        <button class="countdown-result-button countdown-success" type="button" data-result="success">Rigtigt</button>
        <button class="countdown-result-button countdown-incorrect" type="button" data-result="incorrect">Forkert</button>
      </div>
      <button class="back-button" type="button">← Tilbage til spilhub</button>
    </section>
    <dialog class="result-dialog" id="panic-result-dialog" aria-labelledby="panic-result-message">
      <div class="result-dialog-content">
        <button class="overlay-close" id="close-panic-result" type="button" aria-label="Luk">×</button>
        <p id="panic-result-message"></p>
      </div>
    </dialog>
  `;

  const display = app.querySelector("#countdown-display");
  const actions = app.querySelector("#countdown-actions");
  const dialog = app.querySelector("#panic-result-dialog");
  const message = app.querySelector("#panic-result-message");
  const resultMessages = {
    success: "Du gik ikke i panik! Det giver 3 point.",
    incorrect: "Neeej, det er ikke rigtigt. -1 point",
  };
  let count = 5;

  app.querySelectorAll("[data-result]").forEach((button) => {
    button.addEventListener("click", () => {
      message.textContent = resultMessages[button.dataset.result];
      dialog.showModal();
    });
  });
  app.querySelector("#close-panic-result").addEventListener("click", () => dialog.close());
  app.querySelector(".back-button").addEventListener("click", () => setPage("hub"));

  panicCountdownTimer = window.setInterval(() => {
    count -= 1;
    if (count === 0) {
      stopPanicCountdown();
      display.textContent = "Færdig!";
      actions.hidden = false;
      return;
    }
    display.textContent = String(count);
  }, 1000);
}

function render() {
  stopPanicCountdown();
  const route = window.location.hash.slice(1);
  currentTime.hidden = !route || route === "start";
  if (!currentTime.hidden) {
    updateCurrentTime();
  }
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
      if (card.id === "joker") {
        renderJokerMinigames();
        return;
      }
      if (card.id === "ace") {
        renderMinigame(acePage);
        return;
      }
      if (card.id === "queen") {
        renderMinigame(queenIntroPage);
        return;
      }
      if (card.id === "king") {
        renderMinigame(kingIntroPage);
        return;
      }
      if (card.id === "two") {
        renderMinigame(twoPage);
        return;
      }
      if (card.id === "three") {
        renderMinigame(threePage);
        return;
      }
      if (card.id === "four") {
        renderMinigame(fourPage);
        return;
      }
      if (card.id === "five") {
        renderMinigame(fivePage);
        return;
      }
      if (card.id === "six") {
        renderMinigame(sixPage);
        return;
      }
      if (card.id === "seven") {
        renderMinigame(sevenPage);
        return;
      }
      if (card.id === "eight") {
        renderMinigame(eightPage);
        return;
      }
      if (card.id === "nine") {
        renderMinigame(ninePage);
        return;
      }
      if (card.id === "ten") {
        renderMinigame(tenPage);
        return;
      }
      if (card.id === "jack") {
        renderMinigame(jackPage);
        return;
      }
      renderPlaceholder(card.name, "Kortspil");
      return;
    }
  }
  if (type === "activity" && id === "beerpong") {
    renderMinigame(beerpongPage);
    return;
  }
  if (type === "activity" && id === "queen") {
    renderQueenPage();
    return;
  }
  if (type === "activity" && id === "king-rule") {
    renderKingRuleEntry();
    return;
  }
  if (type === "activity" && id === "queen-jail") {
    renderMinigame(queenJailPage);
    return;
  }
  if (type === "activity" && id === "who-are-you") {
    renderMinigame(whoAreYouPage);
    return;
  }
  if (type === "activity" && id === "theme-game") {
    renderMinigame(themeGamePage);
    return;
  }
  if (type === "activity" && id === "kims-game") {
    renderMinigame(kimsGamePage);
    return;
  }
  if (type === "activity" && id === "maze-run") {
    renderMinigame(mazeRunPage);
    return;
  }
  if (type === "activity" && id === "snowboarding") {
    renderMinigame(snowboardingPage);
    return;
  }
  if (type === "activity" && id === "panic-countdown") {
    renderPanicCountdown();
    return;
  }
  if (type === "activity" && id === "dba-quiz") {
    renderDbaQuiz();
    return;
  }
  if (type === "memes" && id === "danish") {
    renderDanishMemes();
    return;
  }
  if (type === "minigame") {
    const game = [...jokerMinigames, mandarinPage].find((item) => item.id === id);
    if (game) {
      renderMinigame(game);
      return;
    }
  }
  if (type === "extra") {
    const game = extraGames.find((item) => item.id === id);
    if (game) {
      if (game.id === "circle-break") {
        renderMinigame({
          title: "Julemanden har en glemt en gave til dig",
          image: "jul.jpg",
          alt: "Julemanden med en gave",
        });
        return;
      }
      if (game.id === "fallen-pile") {
        renderMinigame({
          title: "Det gør ondt at dumme sig",
          image: "iPaid.jpg",
          alt: "iPaid",
          description: "Giv 2 point til alle modspillere",
        });
        return;
      }
      if (game.id === "end-game") {
        renderMinigame({
          title: "Tank you for to plai mah ghæme",
          image: "end.jpeg",
          alt: "Afslutning på spillet",
          description: "Hvem vinder?",
        });
        return;
      }
      renderPlaceholder(game.name, "Ekstra spil");
      return;
    }
  }
  setPage("start");
}

window.setInterval(updateCurrentTime, 1000);
window.addEventListener("hashchange", render);
render();
