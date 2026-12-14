# AZ-900 Arena: Microsoft Azure Fundamentals

A quiz game that grades your answers until you're ready to sit AZ-900. There are no lectures: **learn on Microsoft Learn** (so your profile earns XP), then come here to drill, get feedback and track readiness.

**To play:** open [`course/index.html`](course/index.html) in a browser (double-click it). It works offline.

## Modes
| Mode | What it does |
|---|---|
| Daily mission | 10 adaptive questions that target your weakest objectives and bring back past mistakes after a delay |
| Topic drill | Drill one objective, group or skill area. Use it straight after a Learn module |
| Mistakes | Replay every question you got wrong until you get it right |
| Lightning round | 90 seconds of rapid single-choice questions, with a streak multiplier |
| Boss battles | 15 questions from one skill area with 3 lives. Beat all three bosses |
| Exam simulator | 45 questions in 45 minutes, weighted like the real exam, graded at the end |

Every answer gets instant feedback: verdict, partial credit, XP, explanation, a key-idea card, and links back to Microsoft Learn.

## How readiness is judged
- **Objective mastery** (New → Learning → Familiar → Proficient → Mastered) uses your last 10 answers on that objective. Mastered needs 85%+ over 5 or more answers on 2 or more days.
- **Predicted score** /1000 weights each skill area like the exam. Objectives you haven't attempted count as 25% (guessing).
- **Ready to book** when all four HQ checks are green: every objective attempted, every area at 75%+, predicted score 800+, and an exam simulator score of 800+.

## What's here
```
course/
  index.html                         the game engine: open this
  content/objectives.js              56 objectives from the official outline (20 Jul 2026), with key-idea cards
  content/q-cloud-concepts.js        domain A questions
  content/q-architecture-compute.js  domain B: architecture, compute, networking
  content/q-storage-identity.js      domain B: storage, identity, security
  content/q-management-governance.js domain C questions
resources/
  az-900-skills-outline.md           skills measured
  AZ-900-Microsoft-Azure-Fundamentals/   official Microsoft exercises (not in git)
```
The bank has 241 original questions in four formats: single choice, "select two", Yes/No statement sets and matching. Statement and option order is shuffled every time.

## Adding questions
Append to the matching `AZ.add('<objective id>', [...])` list. Always add at the **end**, because question IDs are positional and your saved progress refers to them.
```js
{q:'Question', ch:['A','B','C','D'], a:0, x:'Why'}                      // single choice
{q:'Which TWO ...?', ch:[...], a:[0,2], x:'...'}                        // multiple choice
{q:'For each statement...', s:['...','...','...'], a:[true,false,true], x:'...'}  // Yes/No
{q:'Match ...', i:['item','item'], cat:['Cat A','Cat B'], a:[0,1], x:'...'}       // matching
```

## Progress
Progress is saved in your browser (key `az900-arena-v1`). Use **Profile → Back up progress** now and then.

## Re-fetching resources on a fresh clone
```bash
git clone https://github.com/MicrosoftLearning/AZ-900-Microsoft-Azure-Fundamentals resources/AZ-900-Microsoft-Azure-Fundamentals
```
