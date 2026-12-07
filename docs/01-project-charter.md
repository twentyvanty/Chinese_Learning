# Project Charter — Chinese Learning Web App

| Item | Detail |
|---|---|
| Project name | Chinese Learning Web App |
| Prepared by | Pravetida |
| Date | 2026-12-07 |
| Version | 0.3 (draft) |
| Status | Planning |

## 1. Problem Statement

People who study Chinese on their own often forget new words within a few days, because they review them at random instead of just before they would forget them. They also cannot see how much they have improved, which makes it hard to stay motivated. Most free tools offer either flashcards or tests, but not both together with a clear picture of each learner's progress over time. As a result, many self-learners stop studying before they reach their first HSK goal.

## 2. Business Objectives

1. **Vocabulary retention:** Users can study all HSK 1–2 words with spaced-repetition flashcards by the MVP release (15 January 2027).
2. **Progress tracking:** Every quiz answer is saved per user, and each user can see their words learned, accuracy and daily streak on a personal dashboard by the MVP release.
3. **Ease of use:** A new user can sign up and finish their first flashcard session in under 3 minutes without help, measured during UAT (22 January 2027).
4. **Full HSK coverage:** The vocabulary data model supports all six standard HSK levels from the start, so HSK 3–6 can be added by importing data only, with no code changes.

## 3. Target Users

- **Primary:** Thai university students and young workers who are self-studying Chinese, starting at HSK 1–2 level.
- **Secondary:** Learners in Chinese classes who want extra vocabulary practice between lessons, at any HSK level once HSK 3–6 are added.

## 4. Scope

Features are prioritized with the **MoSCoW** method.

### Must have (MVP)
- Sign up / log in
- HSK 1–2 vocabulary list (Chinese characters, pinyin, Thai and English meaning), stored in a data model that supports HSK levels 1–6
- Flashcards with spaced repetition
- Multiple-choice quiz that saves every result
- Personal progress dashboard (words learned, accuracy, streak, daily activity chart)

### Should / Could have (Phase 2)
- HSK 3–6 vocabulary (about 4,700 more words), imported level by level after each level's data is checked
- Level filter, so users can study one HSK level at a time
- AI chatbot tutor that checks the user's Chinese sentences and explains mistakes
- Chinese short stories with each word marked by its HSK level
- AI suggestions for which words to review next

### Out of Scope
- Speaking and pronunciation practice
- Subscriptions and payments
- Native mobile apps (the web app will be mobile-friendly)
- HSK 3.0 levels 7–9 (advanced)
- Handwriting practice

## 5. Success Metrics (KPIs)

| KPI | Target |
|---|---|
| HSK 1–2 words available as flashcards at MVP release | 100% |
| Code changes needed to add a new HSK level | 0 (data import only) |
| Test users who finish their first session in under 3 minutes | ≥ 80% |
| Average quiz accuracy of test users after 1 week of use | ≥ 70% |
| Test users who come back on at least 3 different days in the UAT week | ≥ 60% |
| Critical bugs open at release | 0 |

## 6. Stakeholders

| Role | Who | Interest |
|---|---|---|
| Product owner / BA | Pravetida | Define requirements and deliver a useful product for the portfolio |
| Developer | Pravetida | Build a working, maintainable full-stack app |
| End users | Students self-studying Chinese | Remember words faster and see their progress |
| Test users | 3–5 classmates and friends | Try the app during UAT and give feedback |

## 7. Timeline (Milestones)

| Milestone | Target date |
|---|---|
| Requirements & design done | 2026-12-25 |
| MVP features done | 2027-01-15 |
| UAT with test users | 2027-01-22 |
| Deployed + portfolio ready | 2027-01-31 |

## 8. Assumptions, Constraints & Risks

### Assumptions
- Users have a smartphone or computer with internet access.
- Users can read Thai or English.
- A free, openly licensed HSK 1–6 word list is available.

### Constraints
- Two months of development time.
- One person works as both BA and developer, while still learning to code.
- Only free tiers of services (Supabase, Vercel) and a small budget for the AI API.

### Risks & Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Learning to code takes longer than planned | MVP is late | Keep the MVP to the 5 must-have features; move everything else to Phase 2 |
| AI API costs grow with usage | Unexpected cost | AI features are Phase 2 only; set a monthly spending limit and use a low-cost model |
| Few test users join UAT | Weak feedback | Invite 5+ people early and give them a short, clear test script |
| Errors in the vocabulary data | Users learn wrong words | Check the word list against an official HSK source before seeding the database |
| Thai meanings for ~5,000 words take too long to prepare | HSK 3–6 is delayed | Launch each level with English meanings first; add Thai meanings in batches (AI-assisted, then spot-checked) |
| Old HSK (6 levels) and new HSK 3.0 (9 levels) word lists differ | Confusing level labels | Use the standard 6-level list for now and record the source version in the data |
