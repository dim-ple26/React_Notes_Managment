# 📝 React Notes Application

## 📌 Project Overview
This is a React-based Notes Application where users can create, view and delete notes. 
The app demonstrates React fundamentals such as components, props, state management, hooks, 
conditional rendering, and user experience handling.

---

## ▶️ How to Run

### 🔧 Requirements
- Node.js (LTS version)
- npm

### 📥 Install dependencies
npm install

### 🚀 Start development server
npm start

---

## 🧩 Component Breakdown

### App.jsx
- Holds main application state
- Manages notes list
- Controls loading simulation
- Passes data using props

### NoteForm.jsx
- Handles new note creation
- Title is required, description optional
- Inline validation
- Disables submit button when invalid

### NoteList.jsx
- Renders list of all notes
- Shows EmptyState when no notes exist

### NoteItem.jsx
- Displays individual note
- Delete button removes note from state immediately

### Loader.jsx
- Simulates API loading using timeout
- Hides notes during loading

### EmptyState.jsx
- Shown when there are no notes after loading

---

## 🔄 State Explanation

- Application state lives inside **App.jsx**
- `useState` manages notes and loading
- `useEffect` is used for loader simulation
- `NoteForm` sends new note upwards using function props
- `NoteList` receives notes through props

No Redux, Context API, or external state library is used.

---

## 🎯 Core Features Implemented

- Add note (Title required, Description optional)
- Delete note
- List all notes
- Loading screen on first load
- Empty state when no notes exist
- Inline error message for invalid input
- Submit disabled when title empty

---

## ⚙️ Assumptions / Limitations

- Notes are stored in memory only (no backend)
- Page refresh will clear notes
- Description field is optional by design
- Basic CSS used (no UI framework)

---

## 👩‍🎓 Developed By
Dimple Gurbani  
Parul University
