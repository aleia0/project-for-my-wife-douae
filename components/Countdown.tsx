"use client";
import { useEffect, useState } from "react";

function nextBirthdayDay(month=9, day=15){
  const now = new Date();
  const year = now.getMonth()+1 > month || (now.getMonth()+1===month && now.getDate()>day) ? now.getFullYear()+1 : now.getFullYear();
  return new Date(year, month-1, day, 0,0,0);
}

export default function Countdown(){
  const [left, setLeft] = useState<string>("");
  useEffect(()=>{
    const target = nextBirthdayDay(9,15);
    const tick = () => {
      const diff = +target - +new Date();
      if(diff<=0){ setLeft("Happy Birthday, Douae! 💖"); return; }
      const d = Math.floor(diff/86400000);
      const h = Math.floor((diff%86400000)/3600000);
      const m = Math.floor((diff%3600000)/60000);
      const s = Math.floor((diff%60000)/1000);
      setLeft(`${d}d ${h}h ${m}m ${s}s`)
    };
    tick(); const id=setInterval(tick,1000); return ()=>clearInterval(id);
  },[]);
  return <div className="card inline-block text-lg">Countdown to Douae’s birthday: <span className="font-semibold text-roseDeep ml-2">{left}</span></div>
}
