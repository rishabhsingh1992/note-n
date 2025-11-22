import { CreateNote, UpdateNote, DeleteNote, SelectNote } from "@/types/note";

export type NotesActions =
  | { type: "CREATE_NOTE"; payload: CreateNote }
  | { type: "UPDATE_NOTE"; payload: UpdateNote }
  | { type: "DELETE_NOTE"; payload: DeleteNote }
  | { type: "SELECT_NOTE"; payload: SelectNote };
