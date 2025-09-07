import Link from "next/link";

export default function Navbar(){
  return (
    <header className="sticky top-0 z-40 bg-white/50 backdrop-blur border-b border-white/60">
      <nav className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-roseDeep text-lg">♥ Alae × Douae</Link>
        <div className="flex gap-4 text-sm">
          <Link href="/letters" className="hover:text-roseDeep">Letters</Link>
          <Link href="/certificate" className="hover:text-roseDeep">Certificates</Link>
          <Link href="/message" className="hover:text-roseDeep">Message</Link>
        </div>
      </nav>
    </header>
  )
}
