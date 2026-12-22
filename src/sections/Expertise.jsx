import { lazy, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { List, Orbit } from 'lucide-react'
import Section from '../components/Section.jsx'
import Stage from '../three/Stage.jsx'
import { Heading } from '../components/Text.jsx'
import { WEBGL } from '../lib/env.js'
import { profile, skills } from '../data/profile.js'
import { recordsForTopic, unique } from '../data/selectors.js'

const SkillsScene = lazy(() => import('../three/SkillsScene.jsx'))
/* inner ring to outer ring, fewest skills first so labels have room */
const groups = unique(skills.map((s) => s.group)).map((g) => [g, skills.filter((s) => s.group === g)]).sort((a, b) => a[1].length - b[1].length)

const SkillList = () => (
  <div className="skill-list">{groups.map(([g, items]) => <section key={g}><h3>{g}</h3><dl>{items.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.about}</dd></div>)}</dl></section>)}</div>
)

export default function Expertise() {
  const [list, setList] = useState(!WEBGL)
  const [name, setName] = useState('SPSS')
  const s = skills.find((k) => k.name === name)
  const linked = unique(s.topics.flatMap(recordsForTopic).map((r) => r.title))
  return (
    <Section id="expertise" bg="#123fa6" dust={{ shape: 'scatter', opacity: 0.4 }} className="expertise">
      <div className="expertise__head">
        <Heading id="expertise-title" lines={['A constellation', 'of skills.']} />
        {WEBGL && <button type="button" className="toggle" onClick={() => setList(!list)}>{list ? <Orbit size={17} /> : <List size={17} />}{list ? 'Show constellation' : 'Show as list'}</button>}
      </div>
      {list ? <SkillList /> : (
        <div className="orrery">
          <Stage className="orrery__stage" fallback={<SkillList />}>{(live) => <SkillsScene live={live} groups={groups} active={name} onSelect={setName} />}</Stage>
          <div className="orrery__chips chips" role="group" aria-label="Choose a skill">{skills.map((k) => <button key={k.name} type="button" aria-pressed={k.name === name} onClick={() => setName(k.name)}>{k.name}</button>)}</div>
          <aside className="orrery__panel" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }}>
                <small>{s.group}</small><h3>{s.name}</h3><p>{s.about}</p>
                {linked.length > 0 && <><h4>Seen in his work</h4><ul>{linked.map((t) => <li key={t}>{t}</li>)}</ul></>}
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      )}
      <h3 className="sub tools__h">Digital toolkit</h3>
      <ul className="tools">{profile.tools.map((t) => <li key={t}>{t}</li>)}</ul>
    </Section>
  )
}
