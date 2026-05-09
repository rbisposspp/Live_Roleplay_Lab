# Live Roleplay Lab

## What it is
Live Roleplay Lab is an interactive ESL speaking tool for browser-based roleplay activities. It loads structured scenarios from `data.js` and supports a teacher view and a student view for guided live practice.

## Who it is for
This project is designed for ESL teachers running live speaking lessons, especially 1-on-1 online classes and workplace communication practice. It is useful when the lesson needs clear prompts, controlled escalation, and structured debriefing.

## Main features
- Teacher and student modes with different lesson views
- Scenario-driven roleplay loaded from `data.js`
- Preparation timer and session controls
- Branch prompts, twists, and target phrase support
- Pronunciation and debrief sections for follow-up practice
- Local browser storage for session state and preferences

## Teaching value
The tool helps teachers run speaking tasks with more structure and less improvisation pressure. It supports negotiation, service, workplace, and everyday communication practice while keeping the learner focused on clear outcomes and useful target language.

## Tech stack
- HTML
- CSS
- Vanilla JavaScript
- localStorage

## How to run
Open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

To open teacher mode:

```text
http://localhost:8000/index.html?mode=teacher
```

## Notes
The app is static and does not require a build step. `package.json` is present for supporting tooling, but the core app runs entirely in the browser.
