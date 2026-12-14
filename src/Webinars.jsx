import { useState } from 'react'

const past = [
  ['3-DAY MASTERCLASS', 'AI Job Search Accelerator', 'ATS resume formats, an application tracker and a full program workbook.'],
  ['WEBINAR', 'LinkedIn Mastery', 'Profile optimization with a masterclass guide and agenda.'],
  ['CAREER WEBINAR', 'Job Hunt 2026', 'Where the openings are and how to apply smarter this year.'],
  ['30-DAY MENTORSHIP', 'Elite Job Accelerator', 'A month of guided resume, LinkedIn, project and interview work.'],
]
const gains = ['A clear picture of today’s fresher hiring process', 'Problem-solving patterns worth practising first', 'A workflow for building projects with free AI tools']

export default function Webinars() {
  const [sent, setSent] = useState(false)
  const submit = (e) => { e.preventDefault(); setSent(true) }

  return (
    <>
      <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-start gap-12 pb-18 pt-18">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <span className="font-mono text-sm font-semibold text-accent">// next live session · free</span>
          <h1 className="text-[clamp(36px,5vw,58px)]">Freshers’ hiring has changed. Build projects with AI.</h1>
          <p className="text-[19px] text-mute">A live session on what companies test now, the problem-solving patterns that keep showing up, and how to ship real projects using free LLMs and AI coding tools.</p>
          <div className="flex flex-wrap gap-2.5 text-sm">
            {['📅 [DATE]', '🕒 [TIME] IST', '🌐 Online · Live'].map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-mute">{t}</span>)}
          </div>
          <h3 className="pt-3 text-[22px]">You’ll walk away with</h3>
          {gains.map((g, i) => <p key={g} className="text-mute"><span className="mr-2 font-mono text-sm font-semibold text-accent">0{i + 1}</span>{g}</p>)}
        </div>

        <div className="min-w-0 flex-[1_1_380px] rounded-2xl border border-line bg-white p-8">
          {!sent ? (
            <form onSubmit={submit} className="flex flex-col gap-3.5">
              <h2 className="text-[28px]">Reserve your seat</h2>
              <p className="text-sm text-mute">The joining link is emailed to you before the session.</p>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">Full name<input required className="w-full rounded-[10px] border border-[#CFCAC0] bg-white px-3.5 py-3 text-base font-normal" /></label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">Email<input type="email" required className="w-full rounded-[10px] border border-[#CFCAC0] bg-white px-3.5 py-3 text-base font-normal" /></label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">College<input className="w-full rounded-[10px] border border-[#CFCAC0] bg-white px-3.5 py-3 text-base font-normal" /></label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">Year<select className="w-full rounded-[10px] border border-[#CFCAC0] bg-white px-3.5 py-3 text-base font-normal">
        {['Final year', 'Third year', 'Second year', 'Graduated'].map((y) => <option key={y}>{y}</option>)}
       </select></label>
              <button type="submit" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer bg-accent text-white border-accent">Register for free</button>
            </form>
          ) : (
            <div className="flex flex-col items-start gap-3">
              <h2 className="text-[28px]">You’re in! 🎉</h2>
              <p className="text-mute">Check your inbox for the joining link. See you live.</p>
              <button onClick={() => setSent(false)} className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer border-ink text-ink">Register someone else</button>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-line bg-sand py-12">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-7">
          <h2 className="text-[34px]">Past programs</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
            {past.map(([tag, title, text]) => (
              <div key={title + tag} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-white p-6">
                <span className="font-mono text-[13px] font-semibold text-accent">{tag}</span>
                <h3 className="text-xl">{title}</h3>
                <p className="text-mute">{text}</p>
              </div>
            ))}
          </div>
          <a href="#" className="font-semibold text-accent">Watch past recordings →</a>
        </div>
      </div>
    </>
  )
}
