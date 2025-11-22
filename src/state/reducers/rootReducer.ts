import { Notes } from "@/types/note";
import { RootAction } from "../actions/rootActions";
import { notesReducer } from "./notesReducer";
import { notebooksReducer } from "./notebooksReducer";

export function rootReducer(state: Notes, action: RootAction) {
  if (
    action.type === "CREATE_NOTE" ||
    action.type === "UPDATE_NOTE" ||
    action.type === "DELETE_NOTE" ||
    action.type === "SELECT_NOTE"
  ) {
    return notesReducer(state, action);
  }

  if (
    action.type === "CREATE_NOTEBOOK" ||
    action.type === "UPDATE_NOTEBOOK" ||
    action.type === "DELETE_NOTEBOOK" ||
    action.type === "SELECT_NOTEBOOK"
  ) {
    return notebooksReducer(state, action);
  }

  if (action.type === "LOAD_NOTES") {
    return action.payload;
  }

  return state;
}
