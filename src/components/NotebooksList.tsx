import { useState } from "react";
import { useNotes } from "@/contexts/NotesContext";
import NotebookItem from "./NotebookItem";

export default function NotebooksList() {
  const {
    state: { notebooks },
    dispatch,
  } = useNotes();
  const [isCreateNotebook, setIsCreateNotebook] = useState<boolean>(false);
  const [newNotebookTitle, setNewNotebookTitle] = useState<string>("");

  function handleCreateNotebook() {
    if (!newNotebookTitle.trim()) {
      return;
    }

    dispatch({
      type: "CREATE_NOTEBOOK",
      payload: {
        notebookTitle: newNotebookTitle,
      },
    });

    setNewNotebookTitle("");
    setIsCreateNotebook(false);
  }

  return (
    <>
      <div className="flex w-64 flex-col justify-between rounded-lg bg-white p-4 shadow-lg">
        <div className="flex flex-col gap-4">
          {notebooks?.map((notebook) => (
            <NotebookItem key={notebook.notebookId} notebook={notebook} />
          ))}
          {isCreateNotebook && (
            <input
              type="text"
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-black focus:border-indigo-600 focus:outline-hidden"
              value={newNotebookTitle}
              onChange={(e) => setNewNotebookTitle(e.target.value)}
              onBlur={handleCreateNotebook}
            />
          )}
          <div className="flex items-center gap-2 rounded-md px-3 py-2 text-black hover:cursor-pointer hover:bg-gray-200">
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

            <span>Recently deleted</span>
          </div>
        </div>

        <button
          type="button"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-black transition duration-300 ease-in-out hover:cursor-pointer hover:bg-gray-200"
          onClick={() => setIsCreateNotebook(true)}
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
              d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          <span>New Notebook</span>
        </button>
      </div>
    </>
  );
}
