const NoteItem = ({ note, deleteNote }) => {
  return (
    <div className="card" style={{ marginTop: "10px" }}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>

      <button className="danger" onClick={() => deleteNote(note.id)}>
        Delete
      </button>
    </div>
  );
};

export default NoteItem;
