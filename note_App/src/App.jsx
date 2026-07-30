
import { useState, useRef } from "react";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  const inputRef = useRef(null);

  function addNote() {
    if (note.trim() === "") return;

    setNotes([...notes, note]);

    setNote("");

    inputRef.current.focus();
  }

  return (
    <div>
      <h1>Notes App</h1>

      <input
        ref={inputRef}
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write a note..."
      />

      <button onClick={addNote}>
        Add Note
      </button>

      <ul>
        {notes.map((item, index) => (
          <li key={index}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;