import letters from "@/data/letters";
import LetterCard from "@/components/LetterCard";

export default function LettersPage(){
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-roseDeep text-center">♡ Love Letters Collection ♡</h1>
      <p className="max-w-3xl mx-auto mt-2 text-center opacity-80">Each card opens the actual PDF. Text and dates are aligned with the PDFs via a simple data file.</p>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {letters.map(l => <LetterCard key={l.id} letter={l} />)}
      </div>
    </section>
  )
}
