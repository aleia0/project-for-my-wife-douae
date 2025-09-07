"use client";
import { useEffect } from "react";

export default function FloatingHearts(){
  useEffect(()=>{
    const root = document.body;
    const make = () => {
      const span = document.createElement("span");
      span.textContent = "💖";
      span.style.position = "fixed";
      span.style.left = Math.random()*100 + "vw";
      span.style.top = "100vh";
      span.style.fontSize = (12+Math.random()*18)+"px";
      span.style.pointerEvents = "none";
      span.style.animation = "rise 6s linear forwards";
      root.append(span);
      setTimeout(()=>span.remove(), 6000);
    };
    const id = setInterval(make, 1600);
    const style = document.createElement("style");
    style.innerHTML = `@keyframes rise { to { transform: translateY(-110vh); opacity:0; } }`;
    document.head.appendChild(style);
    return ()=>{ clearInterval(id); style.remove(); };
  },[]);
  return null;
}
