import { useNotes } from "@/contexts/NotesContext";
import { ThemeContext } from "@/contexts/ThemeContext";
import { useContext } from "react";

export default function Header() {
  const { dispatch } = useNotes();
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      <header className="flex justify-between rounded-lg bg-white px-4 py-2.5 text-black shadow-lg dark:bg-black dark:text-white">
        <h1 className="text-3xl font-semibold">Notes</h1>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="rounded-md p-1.5 transition duration-300 ease-in-out hover:cursor-pointer hover:bg-slate-200"
            onClick={() => {
              dispatch({
                type: "CREATE_NOTE",
                payload: {
                  noteTitle: "",
                  noteBody: "",
                  notebookId: "",
                },
              });
            }}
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
          </button>

          <button
            type="button"
            className="rounded-md p-1.5 transition duration-300 ease-in-out hover:cursor-pointer hover:bg-slate-200"
            onClick={toggleTheme}
          >
            {theme === "light" ? (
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
                  d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                />
              </svg>
            ) : (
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
                  d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                />
              </svg>
            )}
          </button>
        </div>
      </header>
    </>
  );
}
