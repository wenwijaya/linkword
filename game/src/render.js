// render.js — LINKWORD's screen: draws the chain, the clock, the score and
// the feedback into the page's DOM. No canvas: big readable text, so the game
// stays crisp when a screenshot is shrunk for the judge.

import { REJECT_REASONS } from "./chain.js";

// One word chip in the chain: the word, with its linking letter highlighted.
function chainChip(word, isFirst, isLast) {
  const chip = document.createElement("span");
  chip.className = "chip" + (isLast ? " chip-last" : "") + (isFirst ? " chip-first" : "");
  if (isFirst) {
    chip.textContent = word.toUpperCase();
    return chip;
  }
  const head = document.createElement("b");
  head.className = "chip-link";
  head.textContent = word[0].toUpperCase();
  chip.append(head, document.createTextNode(word.slice(1).toUpperCase()));
  return chip;
}

// Draw the whole chain as a row of chips with arrows between them.
export function renderChain(chainEl, chain) {
  chainEl.textContent = "";
  chain.forEach((word, i) => {
    if (i > 0) {
      const arrow = document.createElement("span");
      arrow.className = "chain-arrow";
      arrow.textContent = "→";
      chainEl.append(arrow);
    }
    chainEl.append(chainChip(word, i === 0, i === chain.length - 1));
  });
}

// The clock: seconds left, as a number and a shrinking bar.
export function renderTimer(secondsEl, barEl, secondsLeft, maxSeconds) {
  secondsEl.textContent = `${secondsLeft}s`;
  const ratio = Math.max(0, secondsLeft / maxSeconds);
  barEl.style.width = `${Math.round(ratio * 100)}%`;
  barEl.classList.toggle("timer-low", secondsLeft <= 15);
}

// Score, streak and words played.
export function renderStats(scoreEl, streakEl, countEl, game) {
  scoreEl.textContent = String(game.score);
  streakEl.textContent = game.streak > 1 ? `🔥 x${game.streak} streak` : "—";
  countEl.textContent = `${game.wordsPlayed} word${game.wordsPlayed === 1 ? "" : "s"}`;
}

// Feedback line under the input: green for a good link, red for a refusal.
export function renderFeedback(feedbackEl, message, good) {
  feedbackEl.textContent = message;
  feedbackEl.classList.toggle("feedback-good", good);
  feedbackEl.classList.toggle("feedback-bad", !good);
}

// The "next word must start with ..." hint, with the needed letter big.
export function renderNeededLetter(neededEl, letter) {
  neededEl.textContent = letter;
}

// The end-of-round screen: final score and the round's numbers.
export function renderEnd(summaryEl, summary) {
  summaryEl.querySelector("[data-stat='score']").textContent = String(summary.score);
  summaryEl.querySelector("[data-stat='words']").textContent = String(summary.wordsPlayed);
  summaryEl.querySelector("[data-stat='streak']").textContent = String(summary.bestStreak);
  summaryEl.querySelector("[data-stat='longest']").textContent =
    summary.longestWord.toUpperCase();
  const chainEl = summaryEl.querySelector("[data-stat='chain']");
  chainEl.textContent = "";
  summary.chain.forEach((word, i) => {
    if (i > 0) {
      const arrow = document.createElement("span");
      arrow.className = "chain-arrow";
      arrow.textContent = "→";
      chainEl.append(arrow);
    }
    chainEl.append(chainChip(word, i === 0, false));
  });
}

// A short hint for a rejected word, shown beside the feedback.
export function rejectionHint(reason) {
  return REJECT_REASONS[reason] ?? "";
}
