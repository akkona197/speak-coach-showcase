# Speak Coach

A web app for Vietnamese adults to practise English every day: speak with an AI partner, get corrections after the session, and review each mistake on a spaced schedule until it sticks.

**Live demo:** https://speak-coach-eight.vercel.app (free sign-up with a name and PIN, 20 AI calls per day)

> Bản tiếng Việt ngắn: Speak Coach là app web luyện tiếng Anh cho người Việt đi làm. Người học nói chuyện với Coach, cuối buổi mới xem lỗi, và mỗi lỗi được hẹn ôn lại sau 1, 3, 7 ngày. Có thêm từ mới theo chủ đề, nghe chép chính tả, viết ngắn có sửa, tình huống công việc và lộ trình IELTS 2 năm tự đăng ký.

![Mobile screens: today's tasks, new words, dictation, writing feedback](docs/mobile.jpg)

![Desktop home screen](docs/desktop.jpg)

Screenshots use test data.

## The problem

Customer-service and BPO staff in Vietnam need English at work, and most have tried a general AI chatbot for practice. A chatbot corrects a sentence and then forgets it. Nothing brings the same mistake back the next day, so the same errors repeat.

Speak Coach is built around one loop:

1. **Speak** without interruption for a short session.
2. **See corrections only at the end**, at most a few per session.
3. **Say the correct sentence again**, then meet it again after 1, 3 and 7 days.

## Features

| Area | What the learner does |
|---|---|
| Talk with Coach | Six-turn spoken conversation at the learner's level. Replies are heard first and shown as text on tap. |
| Work role-plays | Upset customer, team meeting, job interview, report to a manager, follow-up call. Coach plays the other side. |
| Recap | Corrections with a short reason in Vietnamese, a say-it-again check, one useful phrase to use next time. |
| Due review | Past mistakes, taught phrases and learned words come back after 1 day. Recalled correctly on the first try without peeking: next in 3 days, then 7. Three clean recalls retire the item. |
| New words | Eight words on one theme with IPA, meaning, example sentence and audio, then an eight-question quiz. |
| Dictation | Six sentences built from the learner's own words and corrections. The app underlines the words that were missed. |
| Short writing | A prompt by level, at most one correction per sentence, a rewritten version, feedback in Vietnamese. |
| Phrase matching game | Four English and Vietnamese pairs drawn from the learner's own material. |
| Today's tasks | A greeting by name and a checklist that ticks itself from saved activity. |
| IELTS path (opt-in) | A 104-week plan in four phases with a target band and minutes per day, plus IELTS Speaking Part 1, 2 and 3 with Coach as examiner. |
| Motivation | Day streak with a goal and one weekly freeze, points, and a plant that grows through six stages. |
| Voice settings | The learner picks the reading voice and speed from the voices on their device. |

## Design decisions

- **No correction while speaking.** Interruptions stop people from talking. All feedback waits for the recap.
- **A fast reply and a slow review.** Each spoken turn makes two model calls: a small model answers in about a second, while a larger model reviews the utterance in the background. The review is attached to the saved turn afterwards.
- **Review is retrieval, not re-reading.** In due review the answer is hidden. Peeking or failing sends the item back to tomorrow, and only an unaided first-try recall lengthens the interval.
- **No separate schedule table.** Due dates are derived from saved activity, so the review history and the schedule cannot drift apart.
- **Prompts stay on the server.** The browser sends a task name and checked parameters. It never sends prompt text.
- **The learner's own material is reused.** Dictation, the matching game and review all draw from words and corrections the learner has already met, which costs no extra model calls.

## Architecture

```mermaid
flowchart LR
  B[Browser: one HTML file, vanilla JS<br/>Web Speech API for mic and voice] -->|task + params| F[Vercel serverless functions]
  F -->|prompt built on server| L[LLM API]
  F --> D[(Neon Postgres)]
  O[Owner stats page] --> F
```

- **Client:** one HTML file in vanilla JavaScript. Speech recognition and speech synthesis use the browser's Web Speech API, with typing as a fallback.
- **Server:** stateless serverless functions on Vercel for login, model calls, saved activity, profile, events and owner statistics.
- **Database:** Neon Postgres. Tables are created on first request and guarded by a schema version check.
- **Models:** a small fast model for spoken replies, a larger model for reviews, vocabulary lessons and writing feedback. Model names are configuration, not code.

### Data

| Table | Content |
|---|---|
| `turns` | One row per activity (`talk`, `shadow`, `vocab`, `dict`, `write`, `game`) with a JSONB payload |
| `profiles` | Job, level, streak goal, phrases in practice, learning track |
| `usage` | One row per model call: task, model, input and output tokens, plan |
| `events` | Whitelisted behaviour events for product analytics |
| `users`, `login_fails` | PIN hashes, consent time, failed-login counters |
| `daily`, `schema_version` | Word of the day; schema version check |

## Cost and abuse controls

- Daily call limit per account (20 for self-registered accounts, configurable) and a shared daily cap across all free accounts.
- Background reviews do not count against the learner, and cannot exceed the number of spoken turns.
- Sign-up limits per day, overall and per hashed IP address.
- PINs are hashed with scrypt. Sessions are HMAC-signed HttpOnly cookies. Five failed logins lock the name for 15 minutes.
- Token usage is logged per call, so cost per learner and per feature can be read from the database.

## Privacy

- Sign-up requires consent to storing practice content and sending it to a third-party AI service.
- A learner can delete their account and all their data from the recap screen.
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

During development each change was checked in two ways:

- **Interface:** scripted browser runs (Playwright with Chrome) at 390 px and 1366 px against mocked API responses, covering every learner flow and asserting there are no JavaScript errors.
- **Server:** the API handlers run against a real Postgres engine in memory (PGlite) to check sign-up limits, quotas, totals, profile rules and the exact prompts sent.

These scripts live with the private source.

## Known limits and roadmap

- Pronunciation is inferred from speech-to-text output, not from audio. There is no phoneme-level scoring.
- The IELTS path has no reading practice, no mock tests and no Writing Task 1 yet. The writing band shown from phase 3 is a model estimate, not an exam score.
- Voices come from the learner's device, so quality differs between phones.
- There is no email on accounts, so a forgotten PIN cannot be recovered by the learner.
- Next: run the test scripts in CI, add daily reminders, add stats for the newer features, measure whether learners who review return more often.

## How it was built

I am a QA team lead in customer service. I designed this product from what I see agents struggle with, and I use it for my own study.

I set the product direction, chose the target learners, reviewed each screen as a user, decided what to ship, and deployed it. The code was written with an AI coding agent working from my requirements and review feedback.

Illustrations of the fox mascot were generated with an AI image tool and cut into separate assets.

## Licence

All rights reserved. This repository is public for viewing and evaluation only. Copying, reusing or deploying the code samples, illustrations or documentation requires written permission from the author. See [LICENSE](LICENSE).

---

Yen Nhi · [GitHub](https://github.com/akkona197) · [LinkedIn](https://www.linkedin.com/in/nhi-phan-29b369195)
