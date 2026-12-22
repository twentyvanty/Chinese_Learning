import Flashcard from "@/components/Flashcard";
import type { Word } from "@/types/word";
import wordsData from "@/data/words.json";

// Server Component: it prepares the data, then hands it to the Flashcard component.
// In Week 2 this one line changes from the JSON file to a Supabase query.
const words: Word[] = wordsData;

export default function FlashcardsPage() {
  return (
    <section className="flex flex-col items-center gap-6">
      <h1 className="text-2xl font-semibold">HSK 1 Flashcards</h1>
      <Flashcard words={words} />
    </section>
  );
}
