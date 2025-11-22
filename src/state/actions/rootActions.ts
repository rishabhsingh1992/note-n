import { Notes } from "@/types/note";
import { NotebooksActions } from "./notebooksActions";
import { NotesActions } from "./notesActions";

export type RootAction =
  | NotesActions
  | NotebooksActions
  | { type: "LOAD_NOTES"; payload: Notes }
