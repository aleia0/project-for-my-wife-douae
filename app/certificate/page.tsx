export default function Certificate(){
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold text-roseDeep text-center">Stars & Certificates</h1>
      <p className="text-center opacity-80 mt-2">Click to open in the browser.</p>
      <ul className="grid md:grid-cols-2 gap-6 mt-8">
        <li className="card"><a className="btn-primary justify-center" href="/pdfs/Star Certificate.pdf" target="_blank">Star Certificate</a></li>
        <li className="card"><a className="btn-primary justify-center" href="/pdfs/pdf.pdf" target="_blank">Star Love Note</a></li>
      </ul>
    </section>
  )
}
