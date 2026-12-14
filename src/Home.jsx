import { Link } from 'react-router-dom'

const tracks = [
  ['01 / BACKEND', 'Node.js & Express', 'Routing, middleware and REST APIs — basics to advanced, with bilingual notes.'],
  ['02 / DATABASE', 'MongoDB', 'CRUD, operators, regex and aggregation, with query sheets and quizzes.'],
  ['03 / FRONTEND', 'React projects', 'Build real apps step by step — starting with a Recipe Finder.'],
  ['04 / CAREER', 'Get hired', 'ATS resumes, LinkedIn optimization, job-search strategy and interview prep.'],
]
const steps = [
  ['Understand it in your language', 'Concepts explained simply, with PPTs, notes and PDFs you keep.'],
  ['Build something real', 'Every module ends in a project you can push to GitHub and show recruiters.'],
  ['Apply with a strategy', 'Resume, LinkedIn and interview prep so your skills actually get seen.'],
]

export default function Home() {
  return (
    <>
      <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center gap-12 pb-20 pt-18">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
          <span className="font-mono text-sm font-semibold text-accent">// learn to code, get hired</span>
          <h1 className="text-[clamp(38px,5.6vw,72px)] leading-[1.03]">Learn to code the way you think. Get hired with a plan.</h1>
          <p className="max-w-[540px] text-[19px] text-mute">Full-stack lessons, real projects and job-search coaching — taught by working developers for students and career switchers.</p>
          <div className="flex flex-wrap gap-3.5">
            <Link to="/courses" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer bg-ink text-cream border-ink">Explore courses</Link>
            <Link to="/webinars" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer border-ink text-ink">Next free webinar →</Link>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_400px] rounded-[20px] bg-ink p-6 shadow-2xl">
          <div className="mb-4 flex gap-2">{[0, 1, 2].map((i) => <span key={i} className="size-3 rounded-full bg-[#3A3D45]" />)}</div>
          <pre className="whitespace-pre-wrap font-mono text-[14.5px] leading-[1.75] text-[#E8E5DD]">
{`// Set up a simple Express server
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, developer!');
});

app.listen(3000);`}
          </pre>
        </div>
      </div>

      <div className="border-y border-line bg-sand py-6">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center gap-x-9 gap-y-3 text-sm">
          <span className="text-mute">Sessions held at</span>
          {[1, 2, 3, 4].map((n) => <b key={n} className="font-display text-[17px]">[Partner {n}]</b>)}
          <span className="text-mute">+ online webinars</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10 py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="max-w-[560px] text-[clamp(30px,4vw,44px)]">Four tracks, from first route to first offer.</h2>
          <Link to="/courses" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer border-ink text-ink">See all courses →</Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
          {tracks.map(([label, title, text], i) => {
            const last = i === tracks.length - 1
            return (
              <div key={label} className={`flex flex-col gap-3 rounded-2xl border p-7 ${last ? 'border-ink bg-ink text-cream' : 'border-line bg-white'}`}>
                <span className={`font-mono text-[13px] font-semibold ${last ? 'text-hi' : 'text-accent'}`}>{label}</span>
                <h3 className="text-2xl">{title}</h3>
                <p className={last ? 'text-[#C9CBD0]' : 'text-mute'}>{text}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10 pb-24">
        <h2 className="text-[clamp(30px,4vw,44px)]">How learning works here</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-9">
          {steps.map(([title, text], i) => (
            <div key={title} className="flex flex-col gap-3 border-t-2 border-ink pt-5">
              <b className="font-mono text-sm">STEP 0{i + 1}</b>
              <h3 className="text-[22px]">{title}</h3>
              <p className="text-mute">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-ink text-cream">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-start gap-4 py-20">
          <span className="font-mono text-sm font-semibold text-hi">FREE LIVE WEBINAR · [DATE & TIME]</span>
          <h2 className="max-w-[720px] text-[clamp(28px,3.6vw,40px)]">Freshers’ hiring has changed. Here’s how to build projects with AI.</h2>
          <p className="max-w-[600px] text-[#C9CBD0]">Problem-solving patterns, free LLMs and AI coding tools — what recruiters look for now.</p>
          <Link to="/webinars" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer bg-hi text-ink border-hi">Reserve your seat</Link>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-between gap-7 py-20">
        <div className="max-w-[620px]">
          <h2 className="mb-2 text-[clamp(26px,3.4vw,36px)]">Learn alongside [N]+ students in our community.</h2>
          <p className="text-mute">Doubts, job leads, session updates and resources — all in one community group.</p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <Link to="/contact" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer bg-accent text-white border-accent">Join the group</Link>
          <Link to="/courses" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer border-ink text-ink">Watch free lessons</Link>
        </div>
      </div>
    </>
  )
}
