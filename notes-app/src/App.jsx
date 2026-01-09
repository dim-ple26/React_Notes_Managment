import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import Loader from './components/Loader';
import EmptyState from './components/EmptyState';

function App() {
  const [notes, setNotes] = useState([]); // Notes store karne ke liye [cite: 149]
  const [loading, setLoading] = useState(true); // Loading state [cite: 161]

  // Simulation: 1.5 seconds baad loader band hoga [cite: 161]
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Nayi note add karne ka function [cite: 150]
  const addNote = (newNote) => {
    setNotes([...notes, { ...newNote, id: Date.now() }]);
  };

  // Note delete karne ka function [cite: 199]
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="app-container">
      <h1>My Notes</h1>
      <NoteForm onAdd={addNote} />
      
      {loading ? (
        <Loader /> // Loading ke waqt list nahi dikhegi [cite: 162]
      ) : notes.length === 0 ? (
        <EmptyState /> // Jab notes khali hon [cite: 163]
      ) : (
        <NoteList notes={notes} onDelete={deleteNote} />
      )}
    </div>
  );
}

export default App;