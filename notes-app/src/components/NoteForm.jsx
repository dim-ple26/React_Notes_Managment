import { useState } from "react";

const NoteForm = ({ addNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title cannot be empty.");
      return;
    }

    addNote({
      id: Date.now(),
      title,
      content,
    });

    // clear form after success
    setTitle("");
    setContent("");
    setError("");
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);

    // remove error automatically
    if (e.target.value.trim()) {
      setError("");
    }
  };

  return (
    <div className="card">
      <h2>Create a Note 📝</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title (required)"
          value={title}
          onChange={handleTitleChange}
        />

        {error && (
          <p style={{ color: "red", marginTop: "-5px" }}>
            {error}
          </p>
        )}

        <textarea
          rows="4"
          placeholder="Description (optional)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          type="submit"
          className="primary"
          disabled={!title.trim()}
          style={{ opacity: !title.trim() ? 0.6 : 1 }}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default NoteForm;
