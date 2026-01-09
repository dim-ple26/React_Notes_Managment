import { useState } from "react";

const NoteForm = ({ addNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    addNote({
      id: Date.now(),
      title,
      content,
    });

    setTitle("");
    setContent("");
  };

  return (
    <div className="card">
      <h2>Create a Note 📝</h2>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter note title…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          rows="4"
          placeholder="Write something interesting…"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className="primary" type="submit">Add Note</button>
      </form>
    </div>
  );
};

export default NoteForm;
