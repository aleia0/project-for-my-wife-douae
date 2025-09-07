"use client";
import { useState } from "react";
import Link from "next/link";
import letters from "@/data/letters";

export default function Heart3D(){
  const [open, setOpen] = useState(false);
  const random = letters[Math.floor(Math.random()*letters.length)];

  return (
    <div className="grid place-items-center gap-6">
      {/* Badge */}
      <div className="text-sm px-4 py-1 rounded-full bg-white/70 backdrop-blur border border-white/60 shadow">
        💗 Douae & Alae — forever • I love you my wife
      </div>

      {/* 3D Heart Button (CSS illusion) */}
      <button onClick={()=>setOpen(true)} aria-label="Open a love letter"
        className="relative isolate w-[280px] h-[280px] rounded-full grid place-items-center"
        style={{perspective:"800px"}}
      >
        <div className="absolute inset-0 rounded-full bg-white/90 shadow-2xl" />
        <div className="relative z-10 w-[220px] h-[220px] rounded-[40%] rotate-45
           bg-gradient-to-br from-[#ff7aa5] via-[#ff497b] to-[#ff7aa5]
           shadow-heart"
           style={{transform:"translateZ(0) rotateX(12deg) rotateY(-12deg)"}}
        >
          <div className="absolute inset-0 rounded-[40%] bg-[radial-gradient(circle_at_30%_30%,#ffc1d4,transparent_40%)]" />
        </div>
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-roseDeep font-semibold">Tap to open a love letter</div>
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={()=>setOpen(false)}>
          <div className="max-w-md w-full card" onClick={e=>e.stopPropagation()}>
            <h3 className="text-xl font-semibold text-roseDeep mb-2">A letter for you, my Douae ♡</h3>
            <p className="mb-4">I picked one for you at random. You can open it now or view all letters.</p>
            <div className="flex flex-col gap-3">
              <Link href={`/letters/${random.id}`} className="btn-primary justify-center">Open: {random.title}</Link>
              <Link href="/letters" className="text-center underline">See all letters</Link>
              <button onClick={()=>setOpen(false)} className="text-center text-sm opacity-70 hover:opacity-100">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
