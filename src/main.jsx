import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownToLine, ArrowUpRight, CodeXml, BriefcaseBusiness, Mail, Moon, Sun, Phone, Sparkles, ArrowDown } from 'lucide-react'
import './index.css'

const skills = [
  { name: 'JavaScript', type: 'LANGUAGE', docs: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'React', type: 'LIBRARY', docs: 'https://react.dev/learn' },
  { name: 'Node.js', type: 'RUNTIME', docs: 'https://nodejs.org/docs/latest/api/' },
]

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('mohit-theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('mohit-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f3f4f0] px-4 py-6 font-sans text-[#18211d] transition-colors duration-300 dark:bg-[#111714] dark:text-[#edf1ec] sm:px-8 sm:py-9">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-[15%] -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(199,224,179,0.23),transparent_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-40 -z-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(228,211,181,0.25),transparent_68%)]" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <a className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-tight text-inherit no-underline" href="#home" aria-label="Mohit Kumar home">
          <span className="grid size-[31px] place-items-center rounded-[10px] bg-[#26352d] text-[17px] font-extrabold tracking-[-.08em] text-[#d9f2be] dark:bg-[#d8efbd] dark:text-[#19221c]">m.</span>
          <span>mohit kumar</span>
        </a>
        <button className="grid size-[42px] place-items-center rounded-full border border-[#233129]/15 bg-transparent text-inherit transition hover:rotate-[-10deg] hover:bg-[#78946d]/10 dark:border-white/15" type="button" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} title={`Switch to ${dark ? 'light' : 'dark'} mode`}>
          {dark ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
        </button>
      </header>

      <section id="home" className="mx-auto mt-7 grid w-full max-w-6xl overflow-hidden rounded-[20px] border border-[#233129]/[.08] bg-white shadow-[0_26px_90px_rgba(38,51,41,0.09),0_2px_8px_rgba(38,51,41,0.03)] transition-colors dark:border-white/[.08] dark:bg-[#1b2420] dark:shadow-[0_26px_90px_rgba(0,0,0,0.24)] sm:mt-12 lg:min-h-[730px] lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="relative flex flex-col justify-between overflow-hidden rounded-t-[19px] bg-[#26352d] p-6 text-[#f3f5ee] sm:p-10 lg:min-h-[730px] lg:rounded-l-[19px] lg:rounded-tr-none lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_30%,rgba(193,222,170,0.12),transparent_46%),radial-gradient(ellipse_at_93%_86%,rgba(205,186,147,0.08),transparent_36%)]" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[9px] font-semibold tracking-[.14em] text-[#d6ddcf]"><span className="size-[7px] rounded-full bg-[#b9e19c] shadow-[0_0_0_4px_rgba(185,225,156,0.12)]" /> OPEN TO OPPORTUNITIES</span>
            <span className="text-[9px] tracking-[.16em] text-white/50">INDIA</span>
          </div>

          <div className="relative z-10 py-10 sm:py-14 lg:py-16">
          
            <p className="mb-2 mt-8 text-[9px] font-semibold tracking-[.16em] text-[#b8c4b1]">HELLO, I’M</p>
            <h1 className="m-0 text-[60px] font-medium leading-[.95] tracking-[-.075em] text-[#f4f4ed] sm:text-[76px]">Mohit<br /><span className="font-serif font-normal italic tracking-[-.08em] text-[#cbe2b6]">Kumar.</span></h1>
            <p className="mt-6 text-[15px] font-medium text-[#f3f4ed]">Software Developer</p>
            <p className="mt-2 max-w-[270px] text-[12px] leading-7 text-white/60">I build thoughtful digital experiences with clean code and a little curiosity.</p>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[8px] font-semibold tracking-[.16em] text-white/60">
            <span className="inline-flex items-center gap-2 md:hidden"><ArrowDown size={15} /> SCROLL TO EXPLORE</span>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-[100px] -right-3 font-serif text-[390px] leading-none text-white/[.025]">M</div>
        </aside>

        <div className="flex flex-col p-6 sm:p-10 lg:min-h-[730px] lg:p-12">
          <div>
            <p className="mb-4 mt-1 text-[9px] font-bold tracking-[.16em] text-[#788479] dark:text-[#a0afa1]">A LITTLE ABOUT ME</p>
            <h2 className="m-0 text-[39px] font-medium leading-[1.02] tracking-[-.07em] text-[#26352d] dark:text-[#edf1e9] sm:text-[52px]">Turning ideas<br className="hidden sm:block" /> into <span className="font-serif font-normal italic text-[#7a9270] dark:text-[#c4dda9]">reality.</span></h2>
          </div>
          <p className="mb-7 mt-5 max-w-[470px] text-[12px] leading-[1.85] text-[#707a72] dark:text-[#adb8ae]">I’m a software developer who enjoys creating useful, intuitive products for the web. I care about the details, love learning new things, and believe great work happens when thoughtful design meets solid engineering.</p>

          <div>
            <div className="flex items-center gap-3 text-[8px] font-bold tracking-[.16em] text-[#7b887d] dark:text-[#abb7ac]"><span>MY TOOLKIT</span><span className="h-px flex-1 bg-[#394b3d]/10 dark:bg-white/10" /></div>
            <div className="mt-3">
              {skills.map((skill, index) => <div className="grid min-h-[43px] grid-cols-[30px_1fr_auto_18px] items-center gap-2.5 border-b border-[#394b3d]/10 dark:border-white/10" key={skill.name}>
                <span className="text-[8px] tracking-[.16em] text-[#a4aea3]">0{index + 1}</span>
                <span className="text-[12px] font-semibold tracking-tight text-[#29372f] dark:text-[#e7ede4]">{skill.name}</span>
                <span className="text-[7px] tracking-[.16em] text-[#a2aaa0]">{skill.type}</span>
                <a href={skill.docs} target="_blank" rel="noopener noreferrer" className="text-[#9ca99b] transition hover:text-[#536c4d]" aria-label={`Read ${skill.name} documentation`}><ArrowUpRight size={17} /></a>
              </div>)}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-3 text-[8px] font-bold tracking-[.16em] text-[#7b887d] dark:text-[#abb7ac]"><span>LET’S CONNECT</span><span className="h-px flex-1 bg-[#394b3d]/10 dark:bg-white/10" /></div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <a href="https://github.com/itzz-mohit" target="_blank" rel="noreferrer" aria-label="GitHub" className="group flex min-w-0 items-center gap-2 rounded-lg border border-[#394b3d]/10 px-2.5 py-3 text-[#435148] no-underline transition hover:-translate-y-0.5 hover:border-[#a6bd91] hover:bg-[#f3f6ef] dark:border-white/10 dark:text-[#d3ddd2] dark:hover:bg-[#27352c]"><CodeXml size={18} /><span className="text-[10px] font-medium">GitHub</span><ArrowUpRight size={14} className="ml-auto shrink-0 text-[#9aa79a]" /></a>
              <a href="https://www.linkedin.com/in/mohit-kumar-18945b33a" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="group flex min-w-0 items-center gap-2 rounded-lg border border-[#394b3d]/10 px-2.5 py-3 text-[#435148] no-underline transition hover:-translate-y-0.5 hover:border-[#a6bd91] hover:bg-[#f3f6ef] dark:border-white/10 dark:text-[#d3ddd2] dark:hover:bg-[#27352c]"><BriefcaseBusiness size={18} /><span className="text-[10px] font-medium">LinkedIn</span><ArrowUpRight size={14} className="ml-auto shrink-0 text-[#9aa79a]" /></a>
              <a href="mailto:mohitbite@gmail.com" aria-label="Email Mohit" className="flex min-w-0 items-center gap-2 rounded-lg border border-[#394b3d]/10 px-2.5 py-3 text-[#435148] no-underline transition hover:-translate-y-0.5 hover:border-[#a6bd91] hover:bg-[#f3f6ef] dark:border-white/10 dark:text-[#d3ddd2] dark:hover:bg-[#27352c]"><Mail size={18} /><span className="text-[10px] font-medium">Email</span><ArrowUpRight size={14} className="ml-auto shrink-0 text-[#9aa79a]" /></a>
              <a href="tel:+917091302506" aria-label="Call Mohit" className="flex min-w-0 items-center gap-2 rounded-lg border border-[#394b3d]/10 px-2.5 py-3 text-[#435148] no-underline transition hover:-translate-y-0.5 hover:border-[#a6bd91] hover:bg-[#f3f6ef] dark:border-white/10 dark:text-[#d3ddd2] dark:hover:bg-[#27352c]"><Phone size={18} /><span className="text-[10px] font-medium">Call</span><ArrowUpRight size={14} className="ml-auto shrink-0 text-[#9aa79a]" /></a>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-4 border-t border-[#394b3d]/10 pt-7 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
            <a className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-md bg-[#29392f] px-4 text-[11px] font-semibold text-[#f0f4ec] no-underline transition hover:-translate-y-0.5 hover:bg-[#3d5645]" href="https://drive.google.com/uc?export=download&id=15BgXTizzUjdsJQXT1NuV51htgcZCz5qx" target="_blank" rel="noreferrer"><ArrowDownToLine size={17} className="text-[#cbe2b6]" /><span>Download resume</span><ArrowUpRight size={15} className="ml-1.5 text-white/60" /></a>
          </div>
        </div>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
