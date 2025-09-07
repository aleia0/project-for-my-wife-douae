export type Letter = {
  id: string;
  title: string;
  summary: string;
  date: string; // ISO or human
  category: "DAILY" | "DEDICATION" | "POETIC";
  file: string; // public path to pdf
};

const letters: Letter[] = [
  {
    id: "first-letter-ar",
    title: "First Letter (Arabic Introduction)",
    summary: "My first heartfelt introduction in Arabic.",
    date: "2023-06-13",
    category: "DEDICATION",
    file: "/pdfs/First Letter introduction in Arabic 13-06-2023.pdf"
  },
  {
    id: "letter-0",
    title: "Letter  0",
    summary: "A quiet promise of love that grows every day.",
    date: "2023-06-01",
    category: "DAILY",
    file: "/pdfs/Letter 0.pdf"
  },
  {
    id: "letter-taaruf",
    title: "Letter of Taaruf",
    summary: "The start of our journey, with intention and faith.",
    date: "2023-06-15",
    category: "POETIC",
    file: "/pdfs/Letter of taaruf.pdf"
  }
];

export default letters;
