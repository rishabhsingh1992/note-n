"use client";

import { Note, Notes } from "@/types/note";
import { RootAction } from "@/state/actions/rootActions";
import { rootReducer } from "@/state/reducers/rootReducer";
import { initialState } from "@/state/initialState";
import {
  createContext,
  Dispatch,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";

interface NotesContextType {
  state: Notes;
  dispatch: Dispatch<RootAction>;
  note: Note | null;
}

export const NotesContext = createContext<NotesContextType | null>(null);

export function NotesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(rootReducer, initialState);
  const isInitialLoad = useRef(true);

  const note = state.notes?.find((n) => n.noteId === state.noteId) || null;

  useEffect(() => {
    if (isInitialLoad.current) {
      let notes;
      try {
        notes = JSON.parse(localStorage.getItem("Notes") || "null");
      } catch {
        notes = null;
      }
      // Validate shape: must be object with notes (array), notebooks (array), noteId (string), notebookId (string)
      const isValid =
        notes &&
        typeof notes === "object" &&
        Array.isArray(notes.notes) &&
        Array.isArray(notes.notebooks) &&
        typeof notes.noteId === "string" &&
        typeof notes.notebookId === "string";

      dispatch({
        type: "LOAD_NOTES",
        payload: isValid ? notes : initialState,
      });

      isInitialLoad.current = false;
      return;
    }
    localStorage.setItem("Notes", JSON.stringify(state));
  }, [state]);

  return (
    <NotesContext value={{ state, dispatch, note }}>{children}</NotesContext>
  );
}

export function useNotes() {
  const notesContext = useContext(NotesContext);

  if (!notesContext) {
    throw new Error("Use Notes in NotesContext Error");
  }

  return notesContext;
}
