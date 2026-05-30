# Smart Board Tug Quiz - Live Server Version

This version runs directly in VS Code with the Live Server extension.

## How To Run

1. Open this folder in VS Code:

```text
C:\Users\utsav\Documents\Codex\2026-05-24\build-a-smart-board-classroom-tug\live-server
```

2. Right-click `index.html`.
3. Click **Open with Live Server**.

No `npm install` is required.

## Files

- `index.html` - page structure
- `style.css` - smart-board tournament UI
- `script.js` - tournament randomizer, level and subject selection, instant answer checking, different questions for each side, rope movement, scoring, sounds, and confetti

## Gameplay

- Select a level, then select a subject.
- Subjects include Mixed, Maths, Computer, and GK.
- Each level has 35 Maths questions, 35 Computer questions, and 35 GK questions.
- All questions are multiple choice.
- Each side receives a different question.
- Tap an option to check instantly.
- A correct answer pulls the rope immediately.
- A correct answer gives that team 1 point and removes 1 point from the opponent.
- First house to 5 pulls wins the match.

## Deploy To Netlify

When you are ready to host:

1. Drag the `live-server` folder into Netlify Drop, or push it to GitHub.
2. If using GitHub, set:
   - Build command: leave empty
   - Publish directory: `.`

If this folder is inside a larger repository, set the publish directory to:

```text
live-server
```
