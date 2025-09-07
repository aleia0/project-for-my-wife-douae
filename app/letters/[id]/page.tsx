import letters from "@/data/letters";
import PDFViewer from "@/components/PDFViewer";
import { notFound } from "next/navigation";

export default function LetterView({ params }: { params: { id: string } }){
  const item = letters.find(x => x.id === params.id);
  if(!item) return notFound();
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-roseDeep">{item.title}</h1>
      <div className="opacity-70 mt-1">Date: {item.date} • Category: {item.category}</div>
      <p className="mt-4">{item.summary}</p>
      <div className="mt-6">
        <PDFViewer src={item.file} />
      </div>
    </section>
  )
}
