import { Link } from 'react-router-dom'

const facts = [['NOW', '[Current role] · [Company]'], ['BEFORE', '[Previous role] · [Company]'], ['TEACHING', '[Training experience]'], ['ALWAYS', 'Founder · DevPath Academy']]
const beliefs = [
  ['Concepts before jargon', 'Plain explanations so the idea clicks first, then the terminology.'],
  ['Build, don’t just watch', 'Projects over theory — every topic ends in something that runs.'],
  ['Skills need visibility', 'Resume, LinkedIn and interview prep are part of the course, not an afterthought.'],
]

export default function About() {
  return (
    <>
      <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center gap-14 pb-18 pt-18">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <span className="font-mono text-sm font-semibold text-accent">// about</span>
          <h1 className="text-[clamp(36px,5vw,60px)]">Code is easier when someone explains it clearly.</h1>
          <p className="text-[19px] text-mute">DevPath Academy started with a simple idea: students shouldn’t have to fight confusing jargon before they can learn the logic. So every lesson starts with the “why”, then the code.</p>
        </div>
        <div className="grid aspect-square max-w-[380px] flex-[1_1_280px] place-items-center rounded-[20px] border-2 border-dashed border-line bg-sand font-mono text-mute">[YOUR PHOTO]</div>
      </div>

      <div className="border-y border-line bg-sand py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-start gap-10">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col items-start gap-2.5">
            <span className="font-mono text-sm font-semibold text-accent">THE TEACHER</span>
            <h2 className="text-[34px]">[Instructor Name]</h2>
            <p className="text-mute">[Role] at [Company]. A working full-stack developer who teaches what the industry actually uses.</p>
            <a href="#" className="font-semibold text-accent">Connect on LinkedIn →</a>
          </div>
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-2.5">
            {facts.map(([k, v]) => <p key={k}><span className="mr-3 font-mono text-sm font-semibold text-accent">{k}</span>{v}</p>)}
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8 py-20">
        <h2 className="text-[clamp(30px,4vw,44px)]">What we believe</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-9">
          {beliefs.map(([t, d]) => (
            <div key={t} className="flex flex-col gap-2.5 border-t-2 border-ink pt-5"><h3 className="text-[22px]">{t}</h3><p className="text-mute">{d}</p></div>
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-6 pb-18">
        <h2 className="text-3xl">Where we’ve taught</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
          {[1, 2, 3, 4].map((n) => <div key={n} className="rounded-2xl border border-line bg-white p-6"><b>[Partner {n}]</b><span className="block text-mute">Campus session</span></div>)}
        </div>
      </div>

      <section className="bg-ink text-cream">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-between gap-5 py-14">
          <h2 className="text-[clamp(26px,3.4vw,36px)]">Want a session at your college?</h2>
          <Link to="/contact" className="inline-block rounded-full border-[1.5px] px-6 py-3.5 font-semibold cursor-pointer bg-hi text-ink border-hi">Invite DevPath Academy</Link>
        </div>
      </section>
    </>
  )
}
