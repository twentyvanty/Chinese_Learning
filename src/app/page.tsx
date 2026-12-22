import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col items-center gap-6 py-16 text-center">
      <h1 className="text-5xl font-bold">学中文</h1>
      <p className="max-w-md text-lg text-stone-600">
        Learn HSK vocabulary with flashcards, quizzes and progress tracking.
      </p>
      <Link
        href="/flashcards"
        className="rounded-full bg-red-700 px-6 py-3 font-medium text-white hover:bg-red-800"
      >
        Start learning →
      </Link>
    </section>
  );
}
