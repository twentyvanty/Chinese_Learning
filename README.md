<div align="center">

# 🀄 Chinese Learning

### 学中文 · Learn Chinese, remember more, see your progress

A web app for self-learners to study Chinese vocabulary with **spaced-repetition flashcards** and **quizzes**,
and to track their own progress on a **personal dashboard**.

![Status](https://img.shields.io/badge/status-in%20development-orange?style=for-the-badge)
![HSK](https://img.shields.io/badge/HSK-1--6-red?style=for-the-badge)
![MVP](https://img.shields.io/badge/MVP-Jan%202027-blue?style=for-the-badge)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Claude](https://img.shields.io/badge/Claude_API-D97757?style=flat-square&logo=anthropic&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [Roadmap](#-roadmap) · [Docs](#-documentation)

</div>

---

## 💡 Why this project?

People who study Chinese on their own often **forget new words within a few days** and **can't see how much they have improved**. Most free tools offer either flashcards or tests, but not both together with a clear picture of each learner's progress.

**Chinese Learning** brings them together: review each word right before you would forget it, test yourself, and watch your progress grow.

## ✨ Features

### MVP

| | Feature | Description |
|:-:|---|---|
| 🔐 | **Accounts** | Sign up and log in; every learner has their own progress |
| 📚 | **HSK 1–2 vocabulary** | Characters, pinyin, and Thai/English meanings, built to grow to all six HSK levels |
| 🃏 | **Smart flashcards** | Spaced repetition shows each word just before you would forget it |
| ✅ | **Quizzes** | Multiple-choice tests that save every answer |
| 📊 | **Progress dashboard** | Words learned, accuracy, daily streak and activity chart |

### Coming in Phase 2

| | Feature | Description |
|:-:|---|---|
| 🏯 | **HSK 3–6** | About 4,700 more words, added level by level, with a level filter |
| 🤖 | **AI tutor** | Write a Chinese sentence and get corrections explained in Thai or English |
| 📖 | **Graded stories** | Short Chinese stories with every word marked by its HSK level |
| 💡 | **Review suggestions** | AI picks the words you should review next |

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend & backend** | [Next.js](https://nextjs.org/) (App Router) · TypeScript |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **Database & auth** | [Supabase](https://supabase.com/) (PostgreSQL) |
| **AI** | [Claude API](https://docs.anthropic.com/) |
| **Charts** | [Recharts](https://recharts.org/) |
| **Hosting** | [Vercel](https://vercel.com/) |

## 📁 Project Structure

```
Chinese_Learning/
├── docs/                 # Project documents (charter, requirements, diagrams, test plans)
├── practice/             # Plain HTML/CSS/JS prototypes built while learning
├── src/
│   ├── app/              # Pages (Next.js App Router)
│   ├── components/       # Reusable UI components (e.g. Flashcard)
│   ├── data/             # Seed vocabulary (JSON)
│   └── types/            # TypeScript types
└── README.md
```

> Database migrations (`supabase/`) will be added in the next milestone.

## 🚀 Getting Started

Requires [Node.js](https://nodejs.org/) 20.9 or later.

```bash
git clone https://github.com/twentyvanty/Chinese_Learning.git
cd Chinese_Learning
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run lint` | Check the code with ESLint |

## 🗺 Roadmap

- [x] Project charter
- [x] Flashcard prototype (HTML/CSS/JavaScript)
- [ ] Requirements and user stories
- [x] Next.js project setup
- [ ] Database design and authentication
- [ ] Vocabulary list and flashcards with spaced repetition
- [ ] Quiz and result tracking
- [ ] Progress dashboard
- [ ] HSK 3–6 vocabulary
- [ ] AI tutor
- [ ] User acceptance testing
- [ ] Deployment

## 📄 Documentation

| Document | Description |
|---|---|
| [Project Charter](docs/01-project-charter.md) | Problem, objectives, scope, KPIs, timeline and risks |

## 🧑‍💻 Author

**Pravetida** — Software Engineering student · [@twentyvanty](https://github.com/twentyvanty)

<div align="center">

⭐ If you find this project interesting, feel free to give it a star!

</div>
