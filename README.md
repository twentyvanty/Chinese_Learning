# Chinese Learning

A web app that helps self-learners study Chinese vocabulary with spaced-repetition flashcards and quizzes, and track their own progress on a personal dashboard.

> 🚧 **Status:** In development. The MVP is planned for January 2027.

## Features

### MVP
- 🔐 Sign up / log in
- 📚 HSK 1–2 vocabulary list with characters, pinyin, and Thai/English meanings
- 🃏 Flashcards with spaced repetition, so you review each word just before you would forget it
- ✅ Multiple-choice quizzes that save every result
- 📊 Personal progress dashboard: words learned, accuracy, daily streak and activity chart

### Planned (Phase 2)
- 🤖 AI tutor that checks your Chinese sentences and explains mistakes
- 📖 Short Chinese stories with each word marked by its HSK level
- 💡 AI suggestions for which words to review next

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend & backend | [Next.js](https://nextjs.org/) (App Router), TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| Database & auth | [Supabase](https://supabase.com/) (PostgreSQL) |
| AI | [Claude API](https://docs.anthropic.com/) |
| Charts | [Recharts](https://recharts.org/) |
| Hosting | [Vercel](https://vercel.com/) |

## Project Structure

```
Chinese_Learning/
├── docs/        # Project documents (charter, requirements, diagrams, test plans)
├── practice/    # Small HTML/CSS/JS exercises built while learning
└── README.md
```

The Next.js app (`src/`), database migrations (`supabase/`) and vocabulary data (`data/`) will be added as development continues.

## Getting Started

The web app has not been set up yet. To try the current practice exercise:

1. Clone the repository:
   ```bash
   git clone https://github.com/twentyvanty/Chinese_Learning.git
   ```
2. Open `practice/day01-flashcard.html` in your browser.

Setup instructions for the full app will be added here.

## Roadmap

- [x] Project charter
- [x] Flashcard prototype (plain HTML/CSS/JS)
- [ ] Requirements and user stories
- [ ] Next.js project setup
- [ ] Database design and authentication
- [ ] Vocabulary list and flashcards with spaced repetition
- [ ] Quiz and result tracking
- [ ] Progress dashboard
- [ ] AI tutor
- [ ] User acceptance testing
- [ ] Deployment

## Documentation

- [Project Charter](docs/01-project-charter.md)

## Author

**Pravetida** — Software Engineering student
