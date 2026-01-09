const NoteItem = ({ note, onDelete }) => {
  return (
    <div className="note-item">
      <h3>Title: {note.title}</h3> {/* Display Title [cite: 191] */}
      <p>Description: {note.description}</p> {/* Display Description [cite: 191] */}
      <button onClick={() => onDelete(note.id)}>Delete</button> {/* Delete Trigger [cite: 195] */}
    </div>
  );
};
export default NoteItem;