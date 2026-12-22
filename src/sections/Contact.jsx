import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import Section from '../components/Section.jsx'
import Button, { CvButton } from '../components/Button.jsx'
import { Heading } from '../components/Text.jsx'
import { profile } from '../data/profile.js'
import { FORMSPREE_ID } from '../lib/env.js'
import { isDesktop } from '../lib/motion.js'
import { copy } from '../lib/clipboard.js'

const DRAFT = 'maharaja-contact-draft'
const blank = { name: '', email: '', subject: '', message: '' }
const saved = () => { try { return { ...blank, ...JSON.parse(sessionStorage.getItem(DRAFT)) } } catch { return blank } }

export default function Contact() {
  const [f, setF] = useState(saved)
  const [status, setStatus] = useState({})
  const [copied, setCopied] = useState(false)
  const set = (e) => {
    const next = { ...f, [e.target.name]: e.target.value }
    setF(next)
    try { sessionStorage.setItem(DRAFT, JSON.stringify(next)) } catch { /* private mode */ }
  }
  const submit = async (e) => {
    e.preventDefault()
    if (!FORMSPREE_ID) {
      location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`)}`
      return setStatus({ text: `Your email app should open with this message ready to send. If it doesn’t, write to ${profile.email}.` })
    }
    setStatus({ busy: true, text: 'Sending…' })
    try {
      const r = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
      if (!r.ok) throw new Error(r.status)
      setF(blank)
      try { sessionStorage.removeItem(DRAFT) } catch { /* private mode */ }
      setStatus({ text: 'Message sent. Thank you.' })
    } catch {
      setStatus({ text: `The message was not sent. Please email ${profile.email} instead.` })
    }
  }
  return (
    <Section id="contact" bg="#101827" dust={{ shape: 'finale', opacity: isDesktop() ? 0.55 : 0.28 }} className="contact">
      <Heading id="contact-title" lines={['Let’s Create', 'Something Meaningful.']} />
      <div className="contact__grid">
        <form onSubmit={submit}>
          <div className="field"><label htmlFor="c-name">Name</label><input id="c-name" name="name" autoComplete="name" required value={f.name} onChange={set} /></div>
          <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" autoComplete="email" required value={f.email} onChange={set} /></div>
          <div className="field field--wide"><label htmlFor="c-subject">Subject</label><input id="c-subject" name="subject" required value={f.subject} onChange={set} /></div>
          <div className="field field--wide"><label htmlFor="c-message">Message</label><textarea id="c-message" name="message" rows="4" required value={f.message} onChange={set} /></div>
          <Button type="submit" variant="gold" disabled={status.busy}>Send message</Button>
          <p className="contact__status" role="status">{status.text}</p>
        </form>
        <div className="contact__side">
          <p>Open to academic collaborations, research discussions, guest lectures, workshops and educational initiatives.</p>
          <a className="contact__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="contact__acts">
            <button type="button" className="copy" onClick={async () => { setCopied(await copy(profile.email)); setTimeout(() => setCopied(false), 2000) }}>{copied ? <Check size={15} /> : <Copy size={15} />}<span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span></button>
            <CvButton />
          </div>
        </div>
      </div>
    </Section>
  )
}
