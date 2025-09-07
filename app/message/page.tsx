"use client";
import { useState } from "react";

const FORMSPREE = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export default function MessagePage(){
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = { name: data.get("name"), email: data.get("email"), message: data.get("message") };

    if(FORMSPREE){
      const res = await fetch(FORMSPREE as string, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: JSON.stringify(payload)
      });
      if(res.ok) setSent(true);
      else alert("Could not send. Please try again.");
    }else{
      const body = encodeURIComponent(`From: ${payload.name} <${payload.email}>\n\n${payload.message}`);
      window.location.href = `mailto:alaeelwalidpersonal@gmail.com?subject=Message for Douae&body=${body}`;
      setSent(true);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-roseDeep text-center">Send a Message</h1>
      <p className="text-center opacity-80 mt-2">Write a sweet message to Douae. This form will email Alae directly.</p>

      {sent ? (
        <div className="card mt-8 text-center text-lg">
          this message was send to me your husband alae, okay hayatii. 💖
        </div>
      ) : (
      <form onSubmit={onSubmit} className="card mt-8 space-y-4">
        <div>
          <label className="block text-sm mb-1">Your name</label>
          <input name="name" required className="w-full rounded-xl border border-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-roseMid" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm mb-1">Your email</label>
          <input type="email" name="email" required className="w-full rounded-xl border border-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-roseMid" placeholder="you@example.com" />
        </div>
        <div>
          <label className="block text-sm mb-1">Message for Douae</label>
          <textarea name="message" required rows={6} className="w-full rounded-xl border border-white/70 px-3 py-2 outline-none focus:ring-2 focus:ring-roseMid" placeholder="Write from the heart..."/>
        </div>
        <button className="btn-primary" type="submit">Send</button>
        {!FORMSPREE && (
          <p className="text-xs opacity-70">Tip: for direct sending without opening your email app, set NEXT_PUBLIC_FORMSPREE_ENDPOINT in Vercel.</p>
        )}
      </form>
      )}
    </section>
  )
}
