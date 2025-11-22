import { useNotes } from "@/contexts/NotesContext";
import { Note } from "@/types/note";

export default function NoteItem({ note }: { note: Note }) {
  const { state, dispatch } = useNotes();

  return (
    <>
      <div
        className={`flex cursor-pointer rounded-md text-black transition hover:bg-gray-200 ${state.noteId === note.noteId ? "bg-zinc-300" : ""}`}
        onClick={() => {
          dispatch({
            type: "SELECT_NOTE",
            payload: {
              noteId: note.noteId,
            },
          });
        }}
      >
        <div className="flex-1 p-3">
          <h3 className="mb-1.5 font-semibold text-gray-800">
            {note.noteTitle || "New Note"}
          </h3>

          <p className="mb-1.5 text-xs text-gray-400">
            {new Date().toISOString().split("T")[0]}
          </p>

          <p className="mb-2 text-sm text-gray-600">
            {note.noteBody || "No additional text"}
          </p>

          <p className="text-sm text-gray-400">{note.notebookId}</p>
        </div>
        <div
          className="flex items-center rounded-e-md p-1.5 hover:bg-red-600 hover:text-white"
          onClick={() =>
            dispatch({
              type: "DELETE_NOTE",
              payload: { noteId: note.noteId },
            })
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
