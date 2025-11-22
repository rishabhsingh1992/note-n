import NoteItem from "./NoteItem";
import { useNotes } from "@/contexts/NotesContext";

export default function NotesList() {
  const {
    state: { notes, notebookId },
  } = useNotes();
  return (
    <>
      <div className="w-64 space-y-3 rounded-lg bg-white p-4 shadow-lg">
        {notes?.filter((n)=> n.notebookId === notebookId).map((note) => (
          <NoteItem key={note.noteId} note={note} />
        ))}
      </div>
    </>
  );
}
