import { NotesActions } from "../actions/notesActions";
import { Note, Notes } from "@/types/note";

export function notesReducer(state: Notes, action: NotesActions) {
  const d = new Date();

  switch (action.type) {
    case "CREATE_NOTE": {
      const newNote: Note = {
        noteId: Date.now().toString(),
        noteTitle: action.payload.noteTitle,
        noteBody: action.payload.noteBody,
        notebookId: action.payload.notebookId,
        createdAt: d.toISOString(),
        updatedAt: d.toISOString(),
      };

      return {
        ...state,
        notes: [newNote, ...state?.notes],
        noteId: newNote.noteId,
      };
    }

    case "UPDATE_NOTE": {
      console.log(action.payload)
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.noteId === action.payload.noteId
            ? {
                ...n,
                noteTitle: action.payload.noteTitle ?? n.noteTitle,
                noteBody: action.payload.noteBody ?? n.noteBody,
                updatedAt: d.toISOString(),
              }
            : n,
        ),
      };
    }

    case "DELETE_NOTE": {
      return {
        ...state,
        notes: state.notes.filter((n) => n.noteId !== action.payload.noteId),
        noteId: state.noteId === action.payload.noteId ? "" : state.noteId,
      };
    }

    case "SELECT_NOTE": {
      return {
        ...state,
        noteId: action.payload.noteId,
      };
    }

    default:
      return state;
  }
}
