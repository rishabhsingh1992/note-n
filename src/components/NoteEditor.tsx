import { useNotes } from "@/contexts/NotesContext";
import { useEffect, useState } from "react";

export default function NoteEditor() {
  const { dispatch, note } = useNotes();

  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");

  useEffect(() => {
    if (note) {
      setNoteTitle(note.noteTitle);
      setNoteBody(note.noteBody);
    }
  }, [note]);

  function saveNote() {
    if (note) {
      dispatch({
        type: "UPDATE_NOTE",
        payload: {
          noteId: note?.noteId,
          noteTitle,
          noteBody,
        },
      });
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4">
      <input
        className="w-full rounded-t-lg border-2 border-transparent bg-white px-4 py-3 text-2xl text-black shadow-lg focus:border-indigo-600 focus:outline-hidden"
        value={noteTitle}
        onChange={(e) => setNoteTitle(e.target.value)}
        onBlur={saveNote}
        placeholder="New Note"
      />

      <textarea
        className="w-full flex-1 rounded-b-lg border-2 border-transparent bg-white px-4 py-3 text-2xl text-black shadow-lg focus:border-indigo-600 focus:outline-hidden"
        value={noteBody}
        onChange={(e) => setNoteBody(e.target.value)}
        onBlur={saveNote}
        placeholder="New Note"
      ></textarea>
    </div>
  );
}
