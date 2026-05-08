# Live Roleplay Lab

Live Roleplay Lab is a lightweight browser app for running English role-play sessions with student and teacher views. It uses scenario objects from `data.js` and renders an interactive session flow with preparation time, branching prompts, twists, pronunciation support, and debrief guidance.

## What It Does

- Runs ESL role-play scenarios directly in the browser with no build step.
- Supports `student` and `teacher` modes through URL parameters.
- Loads scenario content from `data.js`.
- Includes preparation timers, branch prompts, twist prompts, pronunciation cards, and debrief questions.
- Persists session state and preferences with `localStorage`.

## Project Structure

```text
.
|-- index.html
|-- style.css
|-- script.js
|-- data.js
|-- package.json
```

## How To Run

1. Open `index.html` in a browser.
2. Use the default student mode, or open the teacher view with:

```text
index.html?mode=teacher
```

3. To load a specific scenario directly, add the `scenario` query parameter:

```text
index.html?scenario=changing-doctor-appointment
index.html?mode=teacher&scenario=changing-doctor-appointment
```

## Scenario Format

Each scenario in `data.js` follows a structured object format with:

- basic metadata such as `id`, `title`, `level`, `theme`, and `situationLabel`
- `studentBrief` and `teacherBrief`
- `targetPhrases`
- `branches`
- `twists`
- `pronunciationCards`
- `chatPrompts`
- `debrief`
- `media`

This makes it easy to add new role-play situations without changing the main app logic.

## Current Tech

- HTML
- CSS
- Vanilla JavaScript
- Local browser storage

## Validation

- Open the app in the browser and confirm the scenario list loads.
- Switch between default mode and `?mode=teacher`.
- Start, pause, and reset the preparation timer.
- Select a scenario and confirm the UI updates correctly.

## Notes

- The app is static and does not require a bundler.
- `playwright` is listed in `package.json`, which may be used for browser-based validation or future automation.
