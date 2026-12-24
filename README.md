# Speak Coach

An English practice web app for Vietnamese working adults. Learners speak with an AI partner, see corrections only after the session, and meet each of their own mistakes again after 1, 3 and 7 days, until they can say the sentence correctly from memory.

**Live app:** https://speak-coach-eight.vercel.app (free sign-up with a name and PIN, 100 AI calls per day)

> Bản tiếng Việt ngắn: Speak Coach là app web luyện tiếng Anh cho người Việt đi làm. Người học nói chuyện với Coach, cuối buổi mới xem lỗi, và mỗi lỗi được hẹn ôn lại sau 1, 3, 7 ngày cho tới khi tự nói đúng. Lỗi từ bài nói, bài viết và cả lúc trò chuyện trong phố Sài Gòn 3D đều về chung một hàng ôn tập. Có thêm từ vựng qua tranh, viết tay, bài nghe, phòng luyện tập, giải đề theo dạng TOEIC, viết có tô lỗi ngay trong bài và lộ trình IELTS 2 năm tự đăng ký.

![Mobile screens: today's tasks, a conversation, the recap with corrections, due review](docs/mobile.jpg)

Screenshots are taken in the test environment with sample data and scripted AI replies.

## The problem

Customer-service and BPO staff in Vietnam need English at work. A general AI chatbot can correct a sentence, but then it forgets it: nothing brings the same mistake back the next day, so the same errors repeat.

Speak Coach is built around one loop:

1. **Speak** without interruption for a short session.
2. **See corrections only at the end**, at most a few per session.
3. **Say the correct sentence again**, then meet it again after 1, 3 and 7 days.

## What makes it different

Most single features here exist in other apps. The difference is how they are tied together and how much care went into the small moments.

- **The app remembers your mistakes.** Corrections from speaking, from writing and from free chat in the 3D street all join one review queue. The home screen opens with one of the learner's own past mistakes and its correct form.
- **Practice is built from your own material.** Dictation, the practice room, the matching game and the grammar page reuse the learner's own words and corrections before anything generic.
- **One next step.** Every finished activity suggests exactly one thing to do next, chosen from the learner's data, so a growing feature list does not turn into a menu to get lost in.
- **A place to use the language.** A walkable 3D street around Ben Thanh Market where English is needed to help a tourist, order food or shop from a list.
- **Small details are treated as features.** The phone's back button returns to the home screen instead of leaving the app. Sounds and a short confetti burst mark good results only; a weak result gets a calm summary instead. In-app browsers without microphone access get a clear notice and a typing fallback.

## Features

### Speak

| Area | What the learner does |
|---|---|
| Talk with Coach | Six-turn spoken conversation at the learner's level. Replies are heard first and shown as text on tap. |
| Work role-plays | Upset customer, team meeting, job interview, report to a manager, follow-up call. Coach plays the other side. |
| Recap | Corrections with a short reason in Vietnamese, a say-it-again check, and one useful phrase to use next time. |
| IELTS Speaking (opt-in) | Part 1, 2 and 3 with Coach as examiner, inside a 104-week study path with a target band and minutes per day. |

### 3D Saigon street

![3D street: Ben Thanh Market, a dialogue with a tourist, the supermarket, the learner's home](docs/world.jpg)

- A hand-built, walkable scene around Ben Thanh Market, made with three.js and loaded only when opened. It is modelled from photos; no map data is copied.
- Seven characters, each with two dialogue sets that swap by day. A wrong choice explains why it is wrong.
- Free chat with a character is reviewed like a turn with Coach, so its mistakes join the review queue.
- Learners order from six dishes and four drinks, shop for four items from an English list among sixteen goods on the shelves, and ride a lift up to a rooftop café.
- Points earned in lessons become coins for a home, ten pieces of furniture and a pet that can be named and fed.

### Vocabulary

| Area | What the learner does |
|---|---|
| New words | Eight words on one theme with IPA, meaning, example sentence and audio, then an eight-question quiz. |
| Picture vocabulary | Five hand-coded SVG scenes with 62 objects. Tap an object to learn it, then find it from its name. |
| Handwriting | Write the word with a finger or pen. The model reads the strokes without being told the answer. |
| Flashcards from own material | Paste a passage or take a photo; the app picks useful words, builds flip cards and a quiz, and schedules them for review. Photos are not stored. |
| Word book | Every word met so far, grouped by theme, with progress toward "known" (three unaided recalls). |
| Phrase matching game | Four English and Vietnamese pairs drawn from the learner's own material. |

### Practice

![Practice screens: sentence train, picture vocabulary, a practice test, writing with marked corrections](docs/practice.jpg)

| Area | What the learner does |
|---|---|
| Due review | Past mistakes, taught phrases and learned words come back after 1 day. Recalled correctly on the first try without peeking: next in 3 days, then 7. Three clean recalls retire the item. |
| Practice room | Ten mixed questions built from the learner's mistakes and words: meaning, gap fill, pick the correct sentence, and a "sentence train" where wagons are put in order and the train only leaves when the sentence is right. |
| Listening lessons | Eleven short original lessons at A1 to B1, each usable as subtitles, shadowing, dictation and gap fill, and as role play when there are two speakers. |
| Dictation | Six sentences built from the learner's own words and corrections. The app underlines the words that were missed. |
| Writing with marked corrections | A prompt by level, or one of eight IELTS Task 1 charts drawn by the app. Errors are highlighted inside the learner's own text; tapping one shows the fix, the reason and the rule in Vietnamese. Figures in Task 1 answers are checked against the chart. |
| Grammar by your own mistakes | Eight topics sorted by how often the learner gets them wrong, with their own sentences as examples. |
| Practice tests | Five original 20-question tests in the TOEIC format (listening, sentence completion, reading), timed at 15 minutes, resumable, with an explanation for every question. No ETS material is used and no TOEIC score is claimed. |
| Focus timer | 15, 25 or 50 minute rounds that keep running across the app, with an optional strict mode. The mascot cries when a round is abandoned; no points or streak are lost. |

### Staying on track

- **Today's path:** a greeting by name and a short checklist that ticks itself from saved activity, with one button for the next task.
- **Level check:** six to twelve questions that suggest a starting level; the app adjusts it later from real conversations.
- **Motivation:** day streak with a goal and one weekly freeze, points, and a plant that grows through six stages.
- **Comfort:** choice of reading voice and speed, dark mode that follows the device, layouts for phones (portrait and landscape) and desktop, quick search across lessons and words.

![Desktop home screen](docs/desktop.jpg)

## Design decisions

- **No correction while speaking.** Interruptions stop people from talking. All feedback waits for the recap.
- **Reply first, review in the background.** Each spoken turn makes two model calls: one answers the learner, the other reviews the utterance in the background. The review is attached to the saved turn afterwards.
- **Review is retrieval, not re-reading.** In due review the answer is hidden. Peeking or failing sends the item back to tomorrow, and only an unaided first-try recall lengthens the interval.
- **No separate schedule table.** Due dates are derived from saved activity, so the review history and the schedule cannot drift apart.
- **Prompts stay on the server.** The browser sends a task name and checked parameters. It never sends prompt text.
- **The learner's own material is reused.** Dictation, the practice room, the matching game and review all draw from words and corrections the learner has already met, which costs no extra model calls.
- **Celebrate only what was earned.** Sound and confetti follow a good result. A result under half gets a quiet summary, and in dictation a concrete tip for the next try.
- **Heavy parts load late.** The 3D street and its library are fetched only when the learner opens it.

## Architecture

```mermaid
flowchart LR
  B[Browser: one HTML file, vanilla JS<br/>Web Speech API for mic and voice] -->|task + params| F[Vercel serverless functions]
  B -.->|loaded on demand| W[3D street: three.js modules]
  F -->|prompt built on server| L[LLM API]
  F --> D[(Neon Postgres)]
  O[Owner stats page] --> F
```

- **Client:** one HTML file in vanilla JavaScript, plus lazily loaded modules for the 3D street. Speech recognition and speech synthesis use the browser's Web Speech API, with typing as a fallback.
- **Server:** stateless serverless functions on Vercel for login, model calls, saved activity, profile, events and owner statistics.
- **Database:** Neon Postgres. Tables are created on first request and guarded by a schema version check.
- **Models:** one model for every task by default, with an optional separate fast model for spoken replies. Model names are configuration, not code.

### Data

| Table | Content |
|---|---|
| `turns` | One row per activity (`talk`, `shadow`, `vocab`, `dict`, `write`, `practice`, `lesson`, `grammar`, `pic`, `hand`, `exam`, `game`, `deck`, `focus`, `world`) with a JSONB payload |
| `profiles` | Job, level, streak goal, phrases in practice, learning track, state of the 3D street (coins spent, home, pet) |
| `usage` | One row per model call: task, model, input and output tokens, plan |
| `events` | Whitelisted behaviour events for product analytics |
| `users`, `login_fails` | PIN hashes, consent time, failed-login counters |
| `daily`, `schema_version` | Word of the day; schema version check |

## Cost and abuse controls

- Daily call limit per account (100 for self-registered accounts, configurable) and a shared daily cap across all free accounts.
- Background reviews do not count against the learner, and cannot exceed the number of spoken turns.
- Sign-up limits per day, overall and per hashed IP address.
- PINs are hashed with scrypt. Sessions are HMAC-signed HttpOnly cookies. Five failed logins lock the name for 15 minutes. A one-time recovery code, stored hashed, resets a forgotten PIN and has its own attempt limit.
- Token usage is logged per call, so cost per learner and per feature can be read from the database.

## Privacy

- Sign-up requires consent to storing practice content and sending it to a third-party AI service.
- A learner can delete their account and all their data from the settings on the home screen.
- The interface does not name the AI vendor. If a learner sincerely asks, Coach says it is an AI speaking partner and never claims to be human.

## Code samples

The full source is in a private repository. Three short, simplified excerpts show how core parts work:

| File | What it shows |
|---|---|
| [`samples/review-schedule.js`](samples/review-schedule.js) | Spaced review derived from saved activity: 1, 3, 7 day intervals, the recall rule, reset on a repeated mistake |
| [`samples/dictation-score.js`](samples/dictation-score.js) | In-order word matching for dictation, with the missed words returned for highlighting |
| [`samples/daily-quota.sql`](samples/daily-quota.sql) | The single Postgres query that gates every model call: per-user limit, shared free cap, background-review rule |

Prompts are not published.

## Testing

Every release is checked by scripts that use the app the way a learner does. The real API handlers run against a real Postgres engine in memory (PGlite); only the model, the microphone and the voice are simulated.

| Check | Size |
|---|---|
| Scripted user scenarios (Playwright with Chrome, phone and desktop sizes), each asserting that no JavaScript error occurred | 100 |
| Server checks: sign-up limits, quotas, totals, profile rules, recovery codes | 21 |
| Random-tap runs with injected network failures and the phone's back button | run before each release |
| Multi-day run: a mistake must return after 1, 3 and 7 days, then retire | 1 |
| Full pass on a WebKit engine build, to catch failures that only Safari-family browsers show | 19 steps |

The scripts live with the private source.

## Known limits and roadmap

- Pronunciation is inferred from speech-to-text output, not from audio. There is no phoneme-level scoring.
- Speech recognition and voices come from the learner's browser and device, so quality differs between phones. Automated tests simulate the microphone, the voice and the model; checks on real phones are manual.
- The practice tests are short and original. They follow the TOEIC format but give no official score. The writing band is a model estimate, not an exam score.
- The 3D street is a stylised scene, not a map, and has not been profiled on low-end phones yet.
- There is no email on accounts. A learner who loses both the PIN and the recovery code cannot get back in.
- Next: run the test scripts in CI, add daily reminders, add stats for the newer features, measure whether learners who review return more often.

## How it was built

I am a QA team lead in customer service. I designed this product from what I see agents struggle with, and I use it for my own study.

I set the product direction, chose the target learners, specified each feature from references I collected, and decide what ships. I own the production setup (hosting, database, keys, cost limits) and test releases on my own phone. I also set the release rule: every feature is tested as a user before it ships, which is where the 100 scenarios come from.

The code was written with an AI coding agent working from my requirements and review feedback.

Illustrations of the fox mascot were generated with an AI image tool and cut into separate assets.

## Licence

All rights reserved. This repository is public for viewing and evaluation only. Copying, reusing or deploying the code samples, illustrations or documentation requires written permission from the author. See [LICENSE](LICENSE).

---

Yen Nhi · [GitHub](https://github.com/akkona197) · [LinkedIn](https://www.linkedin.com/in/nhiphan197/)
