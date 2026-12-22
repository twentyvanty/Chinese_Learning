"use client"; // this component runs in the browser because it has buttons and state

import { useState } from "react";
import type { Word } from "@/types/word";

type FlashcardProps = {
  words: Word[];
};

export default function Flashcard({ words: initialWords }: FlashcardProps) {
  // ===== State: values that change =====
  // When you call a set... function, React redraws the page for you.
  // No more getElementById, textContent or renderWordList()!
  const [words, setWords] = useState(initialWords);
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [knownIds, setKnownIds] = useState<number[]>([]); // ids of words the user knows

  const word = words[index];
  const isKnown = knownIds.includes(word.id);

  // ===== Functions =====

  // ✅ Example (done): Day 1 card.addEventListener + classList.toggle("hidden")
  function toggleAnswer() {
    setShowAnswer(!showAnswer);
  }

  // TODO 1: Day 1 goNext. Use setIndex(...) instead of index += 1.
  function goNext() {
    let next = index + 1
    if (next === words.length) {
      next = 0
    }
    setIndex(next)
  }

  // TODO 2: Day 1 goPrev.
  function goPrev() {
    let prev = index - 1
    if (prev === -1) {
      prev = words.length - 1
    }
    setIndex(prev)
  }

  // TODO 3: Day 2 "I know it". Save the word's id (not its index!), then go to the next word.
  function markKnown() {
    if (!knownIds.includes(word.id)) {
      setKnownIds([...knownIds, word.id])
    }
    goNext()
  }

  // TODO 4: Day 3 shuffle. Shuffle a copy of words, then setWords(copy) and setIndex(0).
  function shuffleWords() {
    const copy = [...words];
      for (let i = words.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); // random slot from 0 to i

        // swap words[i] and words[j] using a temp "cup"
        const temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
      }
      setIndex(0);
      setWords(copy);
  
  }

  // ===== What to draw =====
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <button
        type="button"
        onClick={toggleAnswer}
        className={`flex h-56 w-72 flex-col items-center justify-center gap-2 rounded-2xl bg-white shadow-md transition ${
          isKnown ? "border-4 border-green-600" : "border-4 border-transparent"
        }`}
      >
        <span className="text-6xl">{word.hanzi}</span>
        {showAnswer && (
          <>
            <span className="text-xl text-stone-500">{word.pinyin}</span>
            <span className="text-lg text-stone-500">
              {word.meaning_en} / {word.meaning_th}
            </span>
          </>
        )}
      </button>

      <p className="text-sm text-stone-500">Click the card to see the answer</p>

      <p className="font-medium">
        Know: {knownIds.length} / {words.length}
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={goPrev} className="rounded-lg bg-stone-200 px-4 py-2 hover:bg-stone-300">
          ← Prev
        </button>
        <button type="button" onClick={markKnown} className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700">
          I know it ✓
        </button>
        <button type="button" onClick={goNext} className="rounded-lg bg-stone-200 px-4 py-2 hover:bg-stone-300">
          Next →
        </button>
        <button type="button" onClick={shuffleWords} className="rounded-lg bg-stone-200 px-4 py-2 hover:bg-stone-300">
          🔀 Shuffle
        </button>
      </div>

      {/* Day 3 renderWordList(), React style: .map() runs once per word */}
      <div className="w-full max-w-md">
        <h2 className="mb-2 font-semibold">📋 Word list</h2>
        <ul className="divide-y divide-stone-200 rounded-lg bg-white shadow-sm">
          {words.map((w) => (
            <li key={w.id} className="px-4 py-2">
              {knownIds.includes(w.id) ? "✓ " : ""}
              {w.hanzi} {w.pinyin} {w.meaning_en} / {w.meaning_th}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
