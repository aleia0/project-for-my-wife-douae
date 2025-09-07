import Link from "next/link";
import type { Letter } from "@/data/letters";

export default function LetterCard({ letter }: { letter: Letter }){
  return (
    <article className="card h-full flex flex-col">
      <div className="text-xs uppercase tracking-wide text-roseDeep/70">{letter.category}</div>
      <h3 className="mt-2 text-lg font-semibold text-roseDeep">{letter.title}</h3>
      <p className="mt-2 text-[15px] leading-6 flex-1">{letter.summary}</p>
      <div className="mt-4 text-sm opacity-70">Date: {letter.date}</div>
      <Link href={`/letters/${letter.id}`} className="btn-primary mt-4 justify-center">Read PDF</Link>
    </article>
  );
}
