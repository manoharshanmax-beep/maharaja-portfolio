import { useEffect } from 'react'
import { Printer } from 'lucide-react'
import { profile, stats, education, experience, books, skills } from '../data/profile.js'
import { lectures, activities, awards } from '../data/archive.js'
import { CV_URL, PREVIEW } from '../lib/env.js'
import { setDust } from '../lib/dustStore.js'

const line = (...x) => x.filter(Boolean).join(', ')

/* Public-safe CV: no home address, phone number or personal details.
   public/cv/Dr-M-Maharaja-CV.pdf is this page printed to PDF. */
export default function Cv() {
  useEffect(() => { document.title = 'Curriculum vitae | Dr. M. Maharaja'; setDust({ opacity: 0 }) }, [])
  const filled = activities.filter((a) => a.items.length)
  return (
    <div className="cv-wrap">
      {!PREVIEW && <div className="cv-tools"><button type="button" className="toggle" onClick={() => print()}><Printer size={17} />Print</button><a className="toggle" href={CV_URL} download>Download PDF</a></div>}
      <article className="cv">
        <header><h1>{profile.name}</h1><p>{profile.qualifications.join(', ')}</p><p>{profile.designation} of {profile.specialisation}<br />{profile.institution}, {profile.city}<br />{profile.email}</p></header>
        <section><h2>Profile</h2><p>{profile.description}</p></section>
        <section><h2>Experience</h2>{[...experience].reverse().map((e) => <div className="cv__row" key={e.institution}><span>{e.from}–{e.to}</span><p><b>{e.role}</b><br />{line(e.institution, e.city)}</p></div>)}</section>
        <section><h2>Education</h2>{education.map((e) => <div className="cv__row" key={e.year}><span>{e.year}</span><p><b>{e.degree}{e.field && ` (${e.field})`}</b>{e.score && `, ${e.score}%`}<br />{line(e.institution, e.affiliation)}</p></div>)}</section>
        <section><h2>Research output</h2><ul className="cv__cols">{stats.slice(1).map((s) => <li key={s.label}><b>{s.value}{s.plus && '+'}</b> {s.label.replace(/^[A-Z](?=[a-z])(?!copus)/, (c) => c.toLowerCase())}</li>)}</ul></section>
        <section><h2>Book and book chapters</h2>{books.map((b) => <p key={b.id}><b>{b.title}</b><br />{line(b.kind, b.publisher, `ISBN ${b.isbn}`)}</p>)}</section>
        <section><h2>Resource person and guest lectures</h2><ul>{lectures.map((l) => <li key={l.title}><b>{l.title}</b>. {line(l.type, l.institution, l.location, l.date)}</li>)}</ul></section>
        {filled.map((a) => <section key={a.category}><h2>{a.category}</h2><ul>{a.items.map((i) => <li key={i.title + i.date}><b>{i.title}</b>{i.organiser && `, ${i.organiser}`}{i.date && `, ${i.date}`}{i.details && `. ${i.details}`}</li>)}</ul></section>)}
        <section><h2>Areas of expertise</h2><p>{profile.expertise.join('; ')}.</p></section>
        <section><h2>Skills</h2><p>{skills.map((s) => s.name).join(', ')}.</p></section>
        <section><h2>Digital toolkit</h2><p>{profile.tools.join(', ')}.</p></section>
        <section><h2>Awards</h2><ul>{awards.map((a) => <li key={a.title}>{line(a.title, a.placement, a.organiser, a.date)}</li>)}</ul></section>
      </article>
    </div>
  )
}
