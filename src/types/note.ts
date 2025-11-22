export interface Notes {
  notebooks: Notebook[];
  notes: Note[];
  notebookId: string;
  noteId: string;
}

export interface Note {
  noteId: string;
  noteTitle: string;
  noteBody: string;
  notebookId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notebook {
  notebookId: string;
  notebookTitle: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNote {
  noteTitle: string;
  noteBody: string;
  notebookId: string;
}

export interface UpdateNote {
  noteId: string;
  noteTitle?: string;
  noteBody?: string;
}

export interface DeleteNote {
  noteId: string;
}

export interface CreateNotebook {
  notebookTitle: string;
}

export interface UpdateNotebook {
  notebookId: string;
  notebookTitle?: string;
}

export interface DeleteNotebook {
  notebookId: string;
}

export interface SelectNotebook {
  notebookId: string;
}

export interface SelectNote {
  noteId: string;
}
