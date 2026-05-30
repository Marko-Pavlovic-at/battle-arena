# Project 3.5 — Battle Arena

> Phase 1 · Difficulty: ⭐⭐⭐ (DOM + functions that take values)

A hero fights a monster, turn by turn. You hit the monster, the monster hits
back, HP drops on both sides until someone falls. On the surface it's the same
shape as Rock-Paper-Scissors — buttons, state, render — and that's on purpose:
you already proved you can do all that. Its **real** job is one new muscle that
tripped you up later: writing functions that **take a value in** (a *parameter*)
and **hand a value back** (a *return*). In RPS, all your functions talked to
each other through global variables. Here, you'll feel why passing values
directly is cleaner — and that's the exact skill the next project needs.

---

## Learning goals

By the end you should be able to, without looking at an example:

- Write a function that **accepts a value** through a parameter, and use that
  value inside it
- Write a function that **returns a value**, and actually *use* what it returns
- See why **one function with a parameter** beats copy-pasting near-identical
  functions
- Reuse everything from Projects 1–3: button clicks, random numbers, `if / else`,
  holding state, and a single `render` function

---

## Requirements (the "what" — the "how" is yours to figure out)

Build it as a small web page (`index.html` + `style.css` + `main.js`), same
shape as your last projects. Core checklist:

- [ ] Show a **hero** and a **monster**, each with **HP** on the page (both start
      at 100).
- [ ] An **"Attack" button**: on click, the hero deals a **random** amount of
      damage to the monster, then the monster deals a **random** amount of damage
      back to the hero.
- [ ] **Update both HP values on the page** after every attack.
- [ ] When either side's HP reaches **0 (or below)**, declare **"You Win"** or
      **"You Lose"** and **stop** accepting more attacks.
- [ ] A **"Reset"** button that puts both back to 100 HP and lets you fight again.

### Definition of done

You can fight round after round, both HP totals are always right, HP never shows
a wrong number, the fight correctly ends the moment someone hits 0, and Reset
fully restores both fighters.

---

## The new idea to try (this is the point of the project)

Both the hero and the monster take damage in the **exact same way**. The lazy
path is to write two near-identical chunks of code. Don't.

Instead, write **one function that takes the damage amount as a parameter** — so
you *hand it* a number when you call it, and it works on whatever number you gave
it. Call that same function twice per turn with different numbers. Feeling one
function behave differently based on **what you pass in** is the whole lesson.

Second: write a small function whose only job is to **roll a random damage
number and `return` it**. Then *use* that returned value when you attack. (In
RPS you wrote a function that returned something but never actually used the
return — this time, use it.)

Don't aim for perfect. Aim for "I passed a value into a function and used what a
function gave back." That's the win.

---

## Stretch goals (only if the core felt easy)

- [ ] Give the hero and monster **different damage ranges** (monster hits harder).
- [ ] Add a **"Heal" button** for the hero — reuse your damage idea, just adding
      instead of subtracting.
- [ ] Show a **battle log** of each hit ("You hit for 12! Monster hits for 8!").
- [ ] Add a **critical hit** chance (e.g. 1-in-5 attacks does double damage).

---

## Resources (read the concept, then write your own version)

Read the *idea*, then build it yourself — don't copy any example line-for-line.

- Functions overview: **MDN — Functions guide**
  <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions>
- Passing values in: **MDN — Function parameters**
  <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions#parameters>
- Handing a value back: **MDN — `return`**
  <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return>
- (Reuse from Project 2) Random number: **MDN — `Math.random()`**
  <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random>
- (Reuse from Project 3) Button clicks: **MDN — `addEventListener`**
  <https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener>

---

## How to get help

Stuck? Don't ask me for the code — ask me about the **logic**. Good things to say:

- "What should my damage function take in, and what should it give back?"
- "What happens first, second, third when I click Attack?"
- "Here's my plan in plain English: … is that sound?"
- "How do I stop the fight once someone hits 0?"

I'll respond with questions and a breakdown to get you unstuck, not the answer.

When you think it's done, tell me and I'll review it before you head back to the
Quest Log.

```
Tip: build it ONE piece at a time. First just show both HP numbers on the page.
THEN make Attack subtract a fixed 10 from the monster. THEN make the damage
random. THEN the monster hits back. THEN the win/lose check. Don't write it all
at once.
```
