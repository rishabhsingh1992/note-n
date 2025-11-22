"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NotebooksList from "@/components/NotebooksList";
import NoteEditor from "@/components/NoteEditor";
import NotesList from "@/components/NotesList";
import { useNotes } from "@/contexts/NotesContext";

export default function Home() {
  const { state } = useNotes();

  return (
    <>
      <div className="flex min-h-screen flex-col gap-4 bg-slate-200 px-4 py-2.5">
        <Header />
        <div className="flex flex-1 gap-2.5">
          <NotebooksList />
          <NotesList />
          <NoteEditor />
        </div>
        <Footer />
      </div>
    </>
  );
}
