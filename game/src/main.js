// main.js — LINKWORD's controller: screens, input, the clock, and the
// screenshot poses (?shot=start|play|end) the maker uses for the entry's
// screenshots. A round is 90 seconds; every valid word adds 4 seconds.

import { ChainGame, MAX_SECONDS, REJECT_REASONS } from "./chain.js";
import {
  renderChain,
  renderEnd,
  renderFeedback,
  renderNeededLetter,
  renderStats,
  renderTimer,
} from "./render.js";
import { mulberry32 } from "./words.js";

const params = new URLSearchParams(location.search);
const shot = params.get("shot");
const seed = Number(params.get("seed") ?? "7") || 7;

const $ = (id) => document.getElementById(id);
const screens = {
  start: $("screen-start"),
  play: $("screen-play"),
  end: $("screen-end"),
};

let game = new ChainGame(mulberry32(seed));
let timerId = null;

function show(name) {
  for (const [key, el] of Object.entries(screens)) {
    el.classList.toggle("hidden", key !== name);
  }
}

function drawAll() {
  renderChain($("chain"), game.chain);
  renderTimer($("seconds"), $("timer-bar"), game.secondsLeft, MAX_SECONDS);
  renderStats($("score"), $("streak"), $("word-count"), game);
  renderNeededLetter($("needed-letter"), game.neededLetter());
}

function stopClock() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startClock() {
  stopClock();
  timerId = setInterval(() => {
    if (game.tick()) {
      stopClock();
      endRound();
    }
    drawAll();
  }, 1000);
}

function endRound() {
  stopClock();
  renderEnd($("end-summary"), game.summary());
  show("end");
}

function submitWord() {
  const input = $("word-input");
  const raw = input.value;
  if (!raw.trim()) return;
  const result = game.play(raw);
  input.value = "";
  input.focus();
  if (result.ok) {
    renderFeedback($("feedback"), game.lastFeedback, true);
  } else if (result.reason === "over") {
    endRound();
    return;
  } else {
    renderFeedback($("feedback"), REJECT_REASONS[result.reason], false);
  }
  drawAll();
  if (game.over) endRound();
}

function newRound() {
  game = new ChainGame(mulberry32((seed + Date.now()) % 2147483647));
  $("word-input").value = "";
  renderFeedback($("feedback"), "Type a word starting with the letter below!", true);
  drawAll();
  show("play");
  startClock();
  $("word-input").focus();
}

// ---- screenshot poses: deterministic states for the entry's screenshots ----
// ?shot=start shows the how-to-play screen. ?shot=play shows a round in
// progress with a chain already going. ?shot=end shows the end of a round.
function poseShot() {
  if (shot === "start") {
    show("start");
    return true;
  }
  if (shot === "play") {
    // Pose a mid-round state directly: the chain is set, not played, so the
    // pose never depends on which starter word the seed draws.
    game = new ChainGame(mulberry32(seed));
    const posed = ["apple", "elephant", "tiger", "rabbit", "table", "eagle"];
    game.chain = [...posed];
    game.used = new Set(posed);
    game.wordsPlayed = posed.length - 1;
    game.streak = 5;
    game.bestStreak = 5;
    game.score = 312;
    game.longestWord = "elephant";
    game.secondsLeft = 47;
    $("word-input").value = "ener";
    renderFeedback($("feedback"), "+52 — EAGLE links from E!", true);
    drawAll();
    show("play");
    return true;
  }
  if (shot === "end") {
    game = new ChainGame(mulberry32(seed));
    const posed = ["apple", "elephant", "tiger", "rabbit", "table", "eagle", "earth", "house", "energy"];
    game.chain = [...posed];
    game.used = new Set(posed);
    game.wordsPlayed = posed.length - 1;
    game.streak = 0;
    game.bestStreak = 6;
    game.score = 486;
    game.longestWord = "elephant";
    game.secondsLeft = 0;
    game.over = true;
    renderEnd($("end-summary"), game.summary());
    show("end");
    return true;
  }
  return false;
}

// ---- wiring ----
$("start-button").addEventListener("click", newRound);
$("submit-button").addEventListener("click", submitWord);
$("word-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") submitWord();
});
$("again-button").addEventListener("click", newRound);
$("menu-button").addEventListener("click", () => {
  stopClock();
  show("start");
});

// A normal visit opens on the how-to-play screen; a ?shot= pose opens posed.
if (!poseShot()) {
  drawAll();
  show("start");
}
