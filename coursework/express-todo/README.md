# Express To-Do example

A classroom example combining a static HTML interface, JavaScript DOM rendering and a Node.js/Express backend.

The server serves the frontend and exposes `GET /api/todos.json`, which returns ten generated example items. The current route does not persist items in MongoDB; the archived database configuration module is intentionally excluded.

To review locally, run `npm install` and `npm start`, then open `http://localhost:3001/`. The dependency manifest was narrowed to those used by the retained files. Syntax was checked, but dependencies and end-to-end behavior were not tested.

Verify course permission and individual authorship before publishing.
