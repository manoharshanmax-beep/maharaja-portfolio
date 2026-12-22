import { Link } from 'react-router-dom'
import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <nav aria-label="Footer"><Link to="/publications">Publications</Link><Link to="/archive">Academic archive</Link><Link to="/cv">Printable profile</Link></nav>
    </footer>
  )
}
