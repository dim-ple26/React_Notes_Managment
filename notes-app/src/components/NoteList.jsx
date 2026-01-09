import NoteItem from "./NoteItem";
import EmptyState from "./EmptyState";

const NoteList = ({ notes, deleteNote }) => {
  if (notes.length === 0) {
    return <EmptyState />;
  }

  return (
    <div>
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} deleteNote={deleteNote} />
      ))}
    </div>
  );
};

export default NoteList;
