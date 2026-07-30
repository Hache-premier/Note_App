
import { useState, useRef } from "react";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const inputRef = useRef(null);

  function addNote() {
    if (note.trim() === "") return;

    if (editingId !== null) {
      const updatedNotes = notes.map((item) =>
        item.id === editingId
          ? { ...item, text: note }
          : item
      );

      setNotes(updatedNotes);

      setEditingId(null);
    } else {
      const newNote = {
        id: crypto.randomUUID(),
        text: note,
      };

      setNotes([...notes, newNote]);
    }

    setNote("");
    inputRef.current.focus();
  }

  function deleteNote(id) {
    const updatedNotes = notes.filter(
      (item) => item.id !== id
    );

    setNotes(updatedNotes);

    if (editingId === id) {
      setEditingId(null);
      setNote("");
    }

    inputRef.current.focus();
  }

  function editNote(id) {
    const selectedNote = notes.find(
      (item) => item.id === id
    );

    setNote(selectedNote.text);

    setEditingId(id);

    inputRef.current.focus();
  }

  return (
    <div>
      <h1>Notes App</h1>

      <input
        ref={inputRef}
        type="text"
        placeholder="Write a note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={addNote}>
        {editingId !== null ? "Update Note" : "Add Note"}
      </button>

      <ul>
        {notes.map((item) => (
          <li key={item.id}>
            <button onClick={() => deleteNote(item.id)}>
              Delete
            </button>

            <button onClick={() => editNote(item.id)}>
              Edit
            </button>

            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;