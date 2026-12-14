import { useState } from 'react'

const info = [['EMAIL', '[hello@yourdomain.com]'], ['PHONE', '[PHONE NUMBER]'], ['COMMUNITY', 'Join the student group →']]
const faqs = [
  ['Do I need prior coding experience?', 'No — courses start from fundamentals and build up through projects.'],
  ['Are sessions live or recorded?', '[Live / recorded / both] — notes and slides are shared after every session.'],
  ['Can you run a session at our college?', 'Yes — choose “A session at my college” in the form above.'],
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-start gap-12 pb-18 pt-18">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <span className="font-mono text-sm font-semibold text-accent">// contact</span>
          <h1 className="text-[clamp(36px,5vw,58px)]">Let’s talk about your next step.</h1>
          <p className="text-[19px] text-mute">Course questions, college sessions, or joining the community — send a message and we’ll reply within [RESPONSE TIME].</p>
          {info.map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-line bg-white px-6 py-4">
              <span className="block font-mono text-[13px] font-semibold text-accent">{k}</span>{v}
            </div>
          ))}
        </div>

        <div className="min-w-0 flex-[1_1_380px] rounded-2xl border border-line bg-white p-8">
          {!sent ? (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-3.5">
              <h2 className="text-[28px]">Send a message</h2>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">Name<input required className="w-full rounded-[10px] border border-[#CFCAC0] bg-white px-3.5 py-3 text-base font-normal" /></label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">Email<input type="email" required className="w-full rounded-[10px] border border-[#CFCAC0] bg-white px-3.5 py-3 text-base font-normal" /></label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">I’m reaching out about<select className="w-full rounded-[10px] border border-[#CFCAC0] bg-white px-3.5 py-3 text-base font-normal">
        {['Enrolling in a course', 'A session at my college', 'Mentorship program', 'Something else'].map((o) => <option key={o}>{o}</option>)}
       </select></label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">Message<textarea rows={4} required className="w-full rounded-[10px] border border-[#CFCAC0] bg-white px-3.5 py-3 text-base font-normal" /></label>
              <button type="submit" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer bg-accent text-white border-accent">Send message</button>
            </form>
          ) : (
            <div className="flex flex-col items-start gap-3">
              <h2 className="text-[28px]">Message sent ✓</h2>
              <p className="text-mute">Thanks for reaching out — we’ll get back to you soon.</p>
              <button onClick={() => setSent(false)} className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer border-ink text-ink">Send another</button>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-line bg-sand py-12">
        <div className="max-w-[1200px] mx-auto px-6 flex max-w-[820px] flex-col gap-4">
          <h2 className="text-[32px]">Quick answers</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-line bg-white px-5 py-4">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-mute">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  )
}
