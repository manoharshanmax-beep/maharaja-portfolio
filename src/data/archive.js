/* ------------------------------------------------------------------
   ACADEMIC ARCHIVE: programmes, activities and awards.
   Optional fields are simply left out until known. The website shows
   each detail, and each filter, only once the data exists.

   Lecture:   { title, topics, institution, location, date, year, type, details }
              type: 'Guest lecture' | 'Resource person' | 'Workshop' |
                    'Seminar' | 'Motivational speech'
   Activity:  { title, organiser, location, date, year, details }
   Award:     { title, date, year, placement, organiser, symbol }
------------------------------------------------------------------- */

export const lectures = [
  { title: 'Innovative Strategies of Modern Commerce', topics: ['Commerce', 'Education'], glyph: '₹' },
  { title: 'Life Skills', topics: ['Life Skills', 'Education'], glyph: '∞' },
  { title: 'AI for Career Guidance', topics: ['Artificial Intelligence', 'Education'], glyph: '→' },
  { title: 'Exploring AI for Students', topics: ['Artificial Intelligence', 'Education'], glyph: '∴' },
  { title: 'Unlocking Research Potential', topics: ['Research Methodology', 'Education'], glyph: '∂' },
  { title: 'Next-Gen Entrepreneurship', topics: ['Entrepreneurship', 'Commerce'], glyph: '%' },
  { title: 'AI-Driven Commerce Research', topics: ['Artificial Intelligence', 'Commerce', 'Research Methodology'], glyph: 'β' },
  { title: 'SPSS Research Training', topics: ['Statistical Analysis', 'Research Methodology'], glyph: 'Σ' },
]

/* Add entries to `items` and each category becomes an expandable list. */
export const activities = [
  { category: 'Academic Programme Leadership', items: [] },
  { category: 'Strategic Academic Initiatives', items: [] },
  { category: 'Faculty Development Programmes', items: [] },
  { category: 'MMTTC Programmes', items: [] },
  { category: 'NEP 2020 Training', items: [] },
  { category: 'Seminars and Conferences', items: [] },
  { category: 'Workshops', items: [] },
  { category: 'Academic Webinars', items: [] },
  { category: 'Online Certifications', items: [] },
  { category: 'Professional Training', items: [] },
]

/* symbol: 'poster' | 'gear' | 'nib' | 'scroll' | 'mask' (the 3D object shown) */
export const awards = [
  { title: 'Best Poster Presentation Award', symbol: 'poster' },
  { title: 'A+ Grade in Maintenance of Electronic Gadgets', symbol: 'gear' },
  { title: 'State-Level Tamil Essay Writing Competition', symbol: 'nib' },
  { title: 'Tamil Essay Writing Competition', symbol: 'scroll' },
  { title: 'MIME Competition', symbol: 'mask' },
]
