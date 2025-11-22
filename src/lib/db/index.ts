// export function openDb(): Promise<IDBDatabase> {
//   return new Promise((resolve, reject) => {
//     const request = indexedDB.open("notesDb", 1);

//     request.onupgradeneeded = () => {
//       const db = request.result;

//       if (!db.objectStoreNames.contains("Notebooks")) {
//         db.createObjectStore("Notebooks", { keyPath: "notebookId" });
//       }

//       if (!db.objectStoreNames.contains("Notes")) {
//         db.createObjectStore("Notes", { keyPath: "noteId" });
//       }
//     };

//     request.onerror = () => {
//       reject(request.error);
//     };

//     request.onsuccess = (event) => {
//       const db = request.result;
//       resolve(db);
//     };
//   });
// }
