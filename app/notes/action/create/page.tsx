import { Metadata } from "next";
import NoteForm from "@/components/NoteForm/NoteForm";
import css from "./CreateNote.module.css";
const baseUrl = process.env.BASE_URL;

export const metadata: Metadata = {
  title: "Create note | NoteHub",
  description: "Create a new note in NoteHub",
  openGraph: {
    title: "Create note | NoteHub",
    description: "Create a new note in NoteHub",
    url: `${baseUrl}notes/action/create`,
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "Note Hub Logo",
      },
    ],
  },
};

const CreateNote = () => {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
};

export default CreateNote;
