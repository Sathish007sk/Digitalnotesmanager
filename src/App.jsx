


import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!title.trim()) return;
    const newNote = {
      id: Date.now(),
      title,
      tag,
    };
    setNotes([newNote, ...notes]);
    setTitle("");
    setTag("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(search.toLowerCase()) &&
      (tag ? note.tag.toLowerCase().includes(tag.toLowerCase()) : true)
    );
  });

  return (
    <div className="app">
      <h1>📒 Digital Notes Manager</h1>

      <div className="note-form">
        <input
          type="text"
          placeholder="Enter note..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter tag..."
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        />
        <button onClick={addNote}>Add Note</button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="note-list">
        {filteredNotes.length === 0 ? (
          <p>No notes found</p>
        ) : (
          filteredNotes.map((note) => (
            <div className="note-card" key={note.id}>
              <h3>{note.title}</h3>
              {note.tag && <span className="tag">#{note.tag}</span>}
              <button onClick={() => deleteNote(note.id)}>❌</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


export default App;







