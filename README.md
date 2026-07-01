# Pulse — Starter Project

A simple feedback board where anyone can post ideas and upvote the ones they like.

This is the **starter repo** for the *Build with Claude Code* course. It's a working app — you can open it right now and use it. But it has several intentional gaps labeled `// TODO` in the code. Your job is to fill them in using Claude Code.

---

## How to open it

No installation required. Just open the file:

```
index.html
```

Double-click it in your file explorer, or drag it into a browser window. The app runs entirely in your browser — no server, no setup.

---

## What it does (already working)

- Post a new idea (up to 140 characters)
- Upvote or un-vote any idea
- Delete an idea
- Ideas persist between page refreshes (stored in your browser's localStorage)
- Sort by Top (most votes) or New (most recent)

---

## What's missing (your TODO list)

Open the code in Claude Code and try asking it to fix each of these:

1. **Character counter** — the input has a 140-char limit but no visible counter
2. **Search filtering** — the search box exists but doesn't filter ideas yet
3. **Success toast** — posting an idea gives no visual confirmation
4. **Vote animation** — the vote count updates but there's no satisfying visual feedback
5. **Rank numbers** — ideas don't show their position (#1, #2, #3...)
6. **Empty-input error** — submitting a blank form does nothing silently

---

## File structure

```
pulse-starter/
├── index.html      ← page structure
├── css/
│   └── style.css   ← all styles
└── js/
    └── app.js      ← all logic (data, render, events)
```

---

## Course: Build with Claude Code

Made by [GetAIWorks](https://getaiworks.com)
