// chain.js — LINKWORD's rules: the word chain, the scoring, the timer.
//
// The twist: every word you play must start with the LAST letter of the
// previous word. APPLE -> ELEPHANT -> TIGER -> RABBIT ... The chain is the
// game: it grows word by word, and every link has to be a real word from the
// wordbook that you have not used yet.

import { LETTER_POINTS, WORD_SET, randomStarterWord } from "./words.js";

export const START_SECONDS = 90; // a round starts with 90 seconds
export const BONUS_SECONDS = 4; // each valid word adds 4 seconds, up to the cap
export const MAX_SECONDS = 120;
export const PENALTY_SECONDS = 3; // an invalid word costs 3 seconds
export const MIN_WORD_LENGTH = 3;

// Why a guess was refused, in words the player reads on screen.
export const REJECT_REASONS = {
  short: "Too short — words need at least 3 letters.",
  letter: "It must start with the last letter of the chain.",
  unknown: "Not in the wordbook — try a common word.",
  used: "Already in the chain — find a fresh word.",
};

// Score a word: 10 points a letter, plus the letters' own points, times a
// streak multiplier that grows with each valid word in a row (up to x2).
export function scoreWord(word, streak) {
  const letters = [...word].reduce((sum, ch) => sum + (LETTER_POINTS[ch] ?? 1), 0);
  const multiplier = Math.min(2, 1 + 0.1 * Math.max(0, streak - 1));
  return Math.round((word.length * 10 + letters) * multiplier);
}

// Check a guess against the chain. Returns { ok: true } or { ok: false, reason }.
export function checkWord(word, lastWord, used) {
  const clean = word.trim().toLowerCase();
  if (clean.length < MIN_WORD_LENGTH) return { ok: false, reason: "short" };
  if (lastWord && clean[0] !== lastWord[lastWord.length - 1]) {
    return { ok: false, reason: "letter" };
  }
  if (!WORD_SET.has(clean)) return { ok: false, reason: "unknown" };
  if (used.has(clean)) return { ok: false, reason: "used" };
  return { ok: true, word: clean };
}

// One round of LINKWORD: the chain, the score, the streak, the clock.
export class ChainGame {
  constructor(random) {
    this.random = random;
    this.reset();
  }

  reset() {
    this.chain = [randomStarterWord(this.random)];
    this.used = new Set(this.chain);
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.secondsLeft = START_SECONDS;
    this.wordsPlayed = 0;
    this.longestWord = this.chain[0];
    this.over = false;
    this.lastFeedback = "";
    this.lastPoints = 0;
  }

  lastWord() {
    return this.chain[this.chain.length - 1];
  }

  neededLetter() {
    const last = this.lastWord();
    return last[last.length - 1].toUpperCase();
  }

  // Play a word. Returns { ok, points, reason } and updates the round.
  play(rawWord) {
    if (this.over) return { ok: false, reason: "over" };
    const checked = checkWord(rawWord, this.lastWord(), this.used);
    if (!checked.ok) {
      this.streak = 0;
      this.secondsLeft = Math.max(0, this.secondsLeft - PENALTY_SECONDS);
      this.lastFeedback = REJECT_REASONS[checked.reason];
      this.lastPoints = 0;
      if (this.secondsLeft <= 0) this.over = true;
      return { ok: false, reason: checked.reason, points: 0 };
    }
    const word = checked.word;
    const points = scoreWord(word, this.streak + 1);
    this.chain.push(word);
    this.used.add(word);
    this.wordsPlayed += 1;
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    if (word.length > this.longestWord.length) this.longestWord = word;
    this.score += points;
    this.secondsLeft = Math.min(MAX_SECONDS, this.secondsLeft + BONUS_SECONDS);
    this.lastFeedback = `+${points} — ${word.toUpperCase()} links from ${word[0].toUpperCase()}!`;
    this.lastPoints = points;
    return { ok: true, points, word };
  }

  // One second of clock. Returns true when the round just ended.
  tick() {
    if (this.over) return true;
    this.secondsLeft -= 1;
    if (this.secondsLeft <= 0) {
      this.secondsLeft = 0;
      this.over = true;
      return true;
    }
    return false;
  }

  // A plain summary for the end screen.
  summary() {
    return {
      score: this.score,
      wordsPlayed: this.wordsPlayed,
      bestStreak: this.bestStreak,
      longestWord: this.longestWord,
      chain: [...this.chain],
    };
  }
}
