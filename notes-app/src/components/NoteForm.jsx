import { useState } from 'react';

const NoteForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Error: Title cannot be empty.'); // Inline error message [cite: 174]
      return;
    }
    onAdd({ title, description });
    setTitle(''); // Form clear on success [cite: 186]
    setDescription('');
    setError('');
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (e.target.value.trim()) setError(''); // Error disappears when valid [cite: 179]
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <div>
        <input
          type="text"
          placeholder="Title (Required)"
          value={title}
          onChange={handleTitleChange}
        />
        {error && <p style={{ color: 'red' }}>{error}</p>} {/* Inline error [cite: 165] */}
      </div>
      <textarea
        placeholder="Description (Optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" disabled={!title.trim()}> {/* Disabled if empty  */}
        Submit
      </button>
    </form>
  );
};

export default NoteForm;