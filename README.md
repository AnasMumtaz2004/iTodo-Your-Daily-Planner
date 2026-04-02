# iTodo

A browser-based task manager built with React and Tailwind CSS. Tasks are saved to localStorage, so they stick around between sessions without needing a backend.

---

## What it does

- Add tasks with a single input field
- Mark tasks as complete with a checkbox (completed tasks show with strikethrough)
- Edit or delete any task
- Toggle visibility of completed tasks using a "Show Finished" checkbox
- Tasks persist across page refreshes via localStorage

---

## Tech stack

- React 18 (with hooks)
- Tailwind CSS v4 for styling
- react-icons for the edit and delete icons
- uuid for generating unique task IDs
- Vite as the build tool

---

## Getting started

Make sure you have Node.js installed, then run:

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173` by default.

---

## Notes

- The Save button stays disabled until the input has more than 3 characters.
- Editing a task pulls the text back into the input field and removes the existing task entry. Save it again to re-add it.
- localStorage is scoped to the browser, so tasks do not sync across devices or browsers.