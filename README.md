# Joineazy – Frontend (React + Vite + Tailwind)

## Overview of frontend design choices

- **Framework**: React with Vite for fast dev server and modern build tooling.
- **Styling**: Tailwind CSS v4 (single import in `src/index.css`), utility-first classes for rapid UI.
- **Routing**: `react-router-dom` with a simple hierarchy; `BrowserRouter` mounted in `src/main.jsx`.
- **State & Data**: Local component state with `useState`/`useEffect`; a lightweight mock API in `src/utils/api.js` that simulates Courses and Assignments for quick iteration.
- **Auth (mocked)**: `src/utils/auth.js` stores a simple user object in `localStorage` and drives role-based UI (student vs professor).
- **Components**: Small, focused components (`Navbar`, `CourseCard`, `AssignmentCard`) for clarity and reuse.
- **UX**: Clean, minimal UI with Tailwind; inline forms for create/edit flows to keep users in context.


## Setup instructions


1) Prerequisites


- Node.js 18+ recommended


2) Install and run (frontend)


```bash
cd "e:/New folder/Fronted"
npm install
npm run dev
```

The app starts on the Vite dev server (usually `http://localhost:5173`).


3) Optional: start the backend (if you want to wire APIs later)

```bash
cd "e:/New folder/Backend"
npm install
npm run dev
```


Tailwind setup: already configured. Styles are loaded via `src/index.css` which contains `@import "tailwindcss";`.


## Screenshots / GIFs of UI flow


Add images to `Fronted/public/screenshots/` (create if missing) and reference them below:


| Screen | Preview |
| --- | --- |
| Login | `public/screenshots/login.png` |
| Dashboard | `public/screenshots/dashboard.png` |
| Course → Assignments | `public/screenshots/assignments.png` |
| Professor – Create/Edit/Delete | `public/screenshots/professor-crud.gif` |


Example embed once assets are added:


```markdown
![Login](public/screenshots/login.png)
![Dashboard](public/screenshots/dashboard.png)
```


## Component structure (optional)


Mermaid diagram (GitHub renders Mermaid):


```mermaid
graph TD
  A[main.jsx] --> B[App]
  B --> C[Navbar]
  B --> D[Routes]
  D --> E[Dashboard]
  D --> F[Assignments]
  D --> G[Login]
  D --> H[Register]
  E --> I[CourseCard]
  F --> J[AssignmentCard]
```


Key files:


- `src/main.jsx`: App bootstrap + router
- `src/index.css`: Tailwind import
- `src/components/Navbar.jsx`: Top navigation, role-aware links
- `src/components/CourseCard.jsx`: Subject tile linking to a course
- `src/components/AssignmentCard.jsx`: Student vs professor actions
- `src/pages/Dashboard.jsx`: Lists subjects; professor can add/edit/delete
- `src/pages/Assignments.jsx`: Lists assignments; professor CRUD, student acknowledge
- `src/pages/Login.jsx`, `src/pages/Register.jsx`: Auth (mocked)
- `src/utils/api.js`: Mock data + CRUD helpers
- `src/utils/auth.js`: Mock auth and role handling


## Notes


- Replace mock API calls with real backend endpoints when ready.
- Secure auth should be implemented server-side; current auth is for demo only.



Demo video
https://drive.google.com/file/d/1tOGEB597WJb8imLpqG6jaM2nPUisE-ts/view?usp=drive_link

Github link
https://github.com/Joshankumar6299/task2/tree/main


