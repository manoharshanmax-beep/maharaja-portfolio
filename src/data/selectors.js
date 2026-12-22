import { books, papers, education, experience, researchFields } from './profile.js'
import { lectures, activities, awards } from './archive.js'

const yearOf = (s) => (s ? String(s).match(/\d{4}/)?.[0] : undefined)
const meta = (...xs) => xs.filter(Boolean).join(' · ')

/* One flat, searchable list of every record on the site. */
export const records = [
  ...experience.map((e) => ({ type: 'Experience', title: e.role, meta: meta(e.institution, e.city), when: `${e.from}–${e.to}`, year: e.from })),
  ...education.map((e) => ({ type: 'Education', title: e.field ? `${e.degree} (${e.field})` : e.degree, meta: meta(e.institution, e.affiliation, e.score && `${e.score}%`), when: e.year, year: yearOf(e.year) })),
  ...books.map((b) => ({ type: 'Publications', title: b.title, meta: meta(b.kind, b.publisher, `ISBN ${b.isbn}`), when: b.year, year: yearOf(b.year) })),
  ...papers.map((p) => ({ type: 'Publications', title: p.title, meta: meta(p.journal, p.issn && `ISSN ${p.issn}`, p.isbn && `ISBN ${p.isbn}`), when: p.year, year: yearOf(p.year) })),
  ...lectures.map((l) => ({ type: 'Guest lectures', title: l.title, meta: meta(l.type, l.institution, l.location) || l.topics.join(' · '), when: l.date, year: yearOf(l.year || l.date), details: l.details })),
  ...activities.flatMap((c) => c.items.map((i) => ({ type: c.category, title: i.title, meta: meta(i.organiser, i.location), when: i.date, year: yearOf(i.year || i.date), details: i.details }))),
  ...awards.map((a) => ({ type: 'Achievements', title: a.title, meta: meta(a.placement, a.organiser), when: a.date, year: yearOf(a.year || a.date) })),
]

export const unique = (xs) => [...new Set(xs.filter(Boolean))]

/* Links between research fields, each backed by a real programme topic. */
export const fieldLinks = (() => {
  const map = new Map()
  for (const l of lectures) {
    const t = l.topics.filter((x) => researchFields.includes(x))
    for (let i = 0; i < t.length; i++)
      for (let j = i + 1; j < t.length; j++) {
        const [a, b] = [t[i], t[j]].sort()
        const k = `${a}|${b}`
        if (!map.has(k)) map.set(k, { a, b, via: [] })
        map.get(k).via.push(l.title)
      }
  }
  return [...map.values()]
})()

export const recordsForTopic = (topic) => [
  ...lectures.filter((l) => l.topics.includes(topic)).map((l) => ({ kind: 'Lecture topic', title: l.title })),
  ...books.filter((b) => b.topics?.includes(topic)).map((b) => ({ kind: b.kind, title: b.title })),
]
