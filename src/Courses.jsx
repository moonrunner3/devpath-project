import { Link } from 'react-router-dom'
import { useState } from 'react'

const courses = [
  { id: 1, cat: 'backend', title: 'Node.js Foundations', desc: 'How Node runs JavaScript on the server, modules, npm and the file system — from Day 1.', perks: ['Day-wise PPTs + PDF notes', 'Hands-on exercises every session'] },
  { id: 2, cat: 'backend', title: 'Express.js: Basics to Advanced', desc: 'Routers, middleware, error handling and building clean REST APIs.', perks: ['Downloadable notes series', 'Build a full CRUD API'] },
  { id: 3, cat: 'database', title: 'MongoDB Mastery', desc: 'CRUD, query operators, regex and the aggregation pipeline, day by day.', perks: ['Excel query cheat sheets', 'Quizzes after every day'] },
  { id: 4, cat: 'frontend', title: 'React by Building', desc: 'Components, state, hooks and APIs — learned by shipping a Recipe Finder app.', perks: ['Step-by-step project build', 'Deploy and add it to your portfolio'] },
]
const filters = ['all', 'backend', 'frontend', 'database', 'career']

const weeks = ['ATS resume rebuild', 'LinkedIn optimization', 'Portfolio projects', 'Interview prep']
const includes = [
  ['Slides', 'Clear PPTs for every session'],
  ['Session notes', 'DOCX + PDF to revise anytime'],
  ['A real project', 'Built live, pushed to GitHub'],
  ['Community access', 'Doubt-clearing community'],
]

export default function Courses() {
  const [active, setActive] = useState('all')
  const shown = active === 'all' ? courses : courses.filter((c) => c.cat === active)
  const showAccelerator = active === 'all' || active === 'career'

  return (
    <>
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-start gap-4 pb-8 pt-18">
        <span className="font-mono text-sm font-semibold text-accent">// courses</span>
        <h1 className="max-w-[760px] text-[clamp(36px,5vw,60px)]">Project-first courses that get you job-ready.</h1>
        <p className="max-w-[620px] text-[19px] text-mute">Each course comes with slides, bilingual notes, practice sheets and a project you build end to end.</p>
        <div className="flex flex-wrap gap-2.5 pt-2.5">
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)}
              className={`cursor-pointer rounded-full border px-[18px] py-2 text-[15px] font-medium capitalize ${active === f ? 'border-ink bg-ink text-cream' : 'border-line bg-white'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 pb-14">
        {shown.map((c) => (
          <div key={c.id} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-7">
            <div className="flex justify-between">
              <span className="font-mono text-[13px] font-semibold uppercase text-accent">{c.cat}</span>
              <span className="rounded-full border border-line px-3 text-[13px] text-mute">[DURATION]</span>
            </div>
            <h3 className="text-2xl">{c.title}</h3>
            <p className="text-mute">{c.desc}</p>
            <ul className="text-mute">{c.perks.map((p) => <li key={p}>✓ {p}</li>)}</ul>
            <div className="mt-auto flex items-center justify-between">
              <b>[₹699]</b>
              <Link to="/contact" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer bg-ink text-cream border-ink">Enroll</Link>
            </div>
          </div>
        ))}

        {showAccelerator && (
          <div className="col-span-full flex flex-wrap items-center justify-between gap-7 rounded-2xl bg-ink p-8 text-cream">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col items-start gap-3">
              <span className="font-mono text-sm font-semibold text-hi">30-DAY MENTORSHIP</span>
              <h2 className="text-[34px]">Elite Job Accelerator</h2>
              <p className="text-[#C9CBD0]">A guided month to go from “applying everywhere” to a focused search — resume, LinkedIn, projects and mock interviews.</p>
              <Link to="/contact" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer bg-hi text-ink border-hi">Apply for the next batch</Link>
            </div>
            <div className="grid flex-[1_1_340px] grid-cols-2 gap-3">
              {weeks.map((w, i) => (
                <div key={w} className="rounded-xl border border-[#2E3138] bg-[#1E2127] p-4">
                  <span className="block font-mono text-[13px] font-semibold text-hi">WEEK {i + 1}</span>{w}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-line bg-sand py-12">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-6">
          <h2 className="text-3xl">Every course includes</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
            {includes.map(([t, d]) => <div key={t}><b className="block">{t}</b><span className="text-mute">{d}</span></div>)}
          </div>
        </div>
      </div>
    </>
  )
}
