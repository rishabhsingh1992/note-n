import {
  CreateNotebook,
  UpdateNotebook,
  DeleteNotebook,
  SelectNotebook,
} from "@/types/note";

export type NotebooksActions =
  | { type: "CREATE_NOTEBOOK"; payload: CreateNotebook }
  | { type: "UPDATE_NOTEBOOK"; payload: UpdateNotebook }
  | { type: "DELETE_NOTEBOOK"; payload: DeleteNotebook }
  | { type: "SELECT_NOTEBOOK"; payload: SelectNotebook };
