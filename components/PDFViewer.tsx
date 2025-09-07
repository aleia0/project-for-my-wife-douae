'use client';
import { useEffect, useRef } from "react";

export default function PDFViewer({ src }: { src: string }){
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(()=>{
    const on = () => { if(ref.current){ ref.current.style.height = (window.innerHeight*0.75)+'px'; } };
    on(); window.addEventListener('resize', on); return ()=>window.removeEventListener('resize', on);
  },[]);
  return (
    <iframe ref={ref} src={src} className="w-full rounded-xl border border-white/70 shadow-lg bg-white"></iframe>
  );
}
