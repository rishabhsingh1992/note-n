import { NotebooksActions } from "../actions/notebooksActions";
import { Notebook, Notes } from "@/types/note";

export function notebooksReducer(state: Notes, action: NotebooksActions) {
  const d = new Date();

  switch (action.type) {
    case "CREATE_NOTEBOOK": {
      const newNotebook: Notebook = {
        notebookId: Date.now().toString(),
        notebookTitle: action.payload.notebookTitle,
        createdAt: d.toISOString(),
        updatedAt: d.toISOString(),
      };

      return {
        ...state,
        notebooks: [newNotebook, ...state?.notebooks],
      };
    }

    case "UPDATE_NOTEBOOK": {
      return {
        ...state,
        notebooks: state.notebooks.map((n) =>
          n.notebookId === action.payload.notebookId
            ? {
                ...n,
                notebookTitle: action.payload.notebookTitle ?? n.notebookTitle,
                updatedAt: d.toISOString(),
              }
            : n,
        ),
      };
    }

    case "DELETE_NOTEBOOK": {
      return {
        ...state,
        notebooks: state.notebooks.filter(
          (n) => n.notebookId !== action.payload.notebookId,
        ),
      };
    }

    case "SELECT_NOTEBOOK": {
      return {
        ...state,
        notebookId: action.payload.notebookId,
      };
    }

    default:
      return state;
  }
}
