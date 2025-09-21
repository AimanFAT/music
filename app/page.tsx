"use client";

import { useState } from "react";

type Flashcard = {
  question: string;
  answer: string;
};

export default function Page() {
  const [flashcards] = useState<Flashcard[]>([
    { question: "What is React?", answer: "A JavaScript library for building UIs." },
    { question: "What is TypeScript?", answer: "A typed superset of JavaScript." },
    { question: "What is JSX?", answer: "Syntax extension that allows mixing HTML with JS." },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const currentCard = flashcards[currentIndex];

  const nextCard = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const prevCard = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-50 to-blue-100 p-6">
      <h1 className="text-3xl font-bold text-purple-800 mb-6">Flashcards</h1>

      <div
        className="w-80 h-48 bg-white rounded-2xl shadow-lg flex items-center justify-center text-center 
                   text-lg font-medium cursor-pointer transition-transform transform hover:scale-105
                   border border-purple-200"
        onClick={() => setShowAnswer(!showAnswer)}
      >
        {showAnswer ? currentCard.answer : currentCard.question}
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={prevCard}
          className="px-4 py-2 bg-purple-300 hover:bg-purple-400 rounded-xl shadow transition"
        >
          Previous
        </button>
        <button
          onClick={nextCard}
          className="px-4 py-2 bg-blue-300 hover:bg-blue-400 rounded-xl shadow transition"
        >
          Next
        </button>
      </div>

      <p className="mt-4 text-sm text-gray-600">
        Card {currentIndex + 1} of {flashcards.length}
      </p>
    </main>
  );
}
