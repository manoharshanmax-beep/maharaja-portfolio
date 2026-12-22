/* ------------------------------------------------------------------
   PROFILE DATA: edit this file to update the website.
   Every page, the 3D scenes, the archive, the CV page and the SEO
   structured data all read from here.
   Only add facts that are in Dr. Maharaja's own records.
------------------------------------------------------------------- */

export const profile = {
  name: 'Dr. M. Maharaja',
  qualifications: ['M.Com.', 'M.Phil.', 'Ph.D.'],
  designation: 'Assistant Professor',
  specialisation: 'Commerce',
  institution: 'Sri S. Ramasamy Naidu Memorial College',
  city: 'Sattur',
  experience: '8+ years',
  email: 'maharajam@srnmcollege.ac.in',
  roles: ['Educator', 'Researcher', 'Author'],
  titles: [
    'Assistant Professor',
    'Commerce Researcher',
    'Published Author',
    'Research Mentor',
    'AI in Education Enthusiast',
    'Academic Speaker',
  ],
  tagline: ['Empowering Minds.', 'Inspiring Research.', 'Shaping Tomorrow.'],
  description:
    'A passionate academician with over eight years of teaching and research experience in Commerce, dedicated to innovative education, research mentorship and student development.',
  expertise: [
    'Innovative teaching methodologies',
    'Curriculum development',
    'Research mentorship',
    'Outcome-Based Education',
    'Artificial Intelligence in education',
    'Institutional development',
    'Student career guidance',
    'Data-driven research',
  ],
  tools: [
    'MS Office', 'Google Scholar', 'Mendeley', 'Google Workspace', 'Moodle LMS', 'edX', 'Edmodo LMS', 'Online assessment tools', 'Video conferencing', 'E-content development',
    'OBS Studio', 'Screen recording', 'Canva', 'Web designing', 'Ad creation', 'Animation', 'Photoshop', 'Tamil and English typing',
  ],
}

/* Counters. `pad` keeps the two-digit style, `plus` adds a + sign. */
export const stats = [
  { value: 8, pad: 2, plus: true, label: 'Years of experience' },
  { value: 30, plus: true, label: 'Research papers presented' },
  { value: 12, label: 'ISSN journal articles' },
  { value: 17, label: 'Papers in ISBN edited volumes' },
  { value: 2, pad: 2, label: 'Scopus-indexed articles' },
  { value: 1, pad: 2, label: 'Published book' },
  { value: 2, pad: 2, label: 'Published book chapters' },
]

export const education = [
  { year: '2025', degree: 'Ph.D.', institution: 'PMT College, Melaneelithanallur', affiliation: 'Manonmaniam Sundaranar University, Tirunelveli' },
  { year: '2017–2018', degree: 'M.Phil.', institution: 'G. Venkataswamy Naidu College, Kovilpatti', affiliation: 'Manonmaniam Sundaranar University, Tirunelveli', score: 86 },
  { year: '2015–2017', degree: 'M.Com.', field: 'Computer Applications', institution: 'G. Venkataswamy Naidu College, Kovilpatti', affiliation: 'Manonmaniam Sundaranar University, Tirunelveli', score: 67.72 },
  { year: '2012–2015', degree: 'B.Com.', field: 'Computer Applications', institution: 'G. Venkataswamy Naidu College, Kovilpatti', affiliation: 'Manonmaniam Sundaranar University, Tirunelveli', score: 68.62 },
  { year: '2012', degree: 'Higher Secondary', institution: 'AV Higher Secondary School, Kovilpatti', affiliation: 'State Board of Tamil Nadu', score: 74.42 },
  { year: '2010', degree: 'SSLC', institution: 'Viswakarma High School, Kovilpatti', affiliation: 'State Board of Tamil Nadu', score: 58 },
]

export const experience = [
  { from: '2018', to: '2021', role: 'Assistant Professor', institution: 'G. Venkataswamy Naidu College', city: 'Kovilpatti' },
  { from: '2023', to: '2026', role: 'Assistant Professor', institution: 'Don Bosco College of Arts & Science', city: 'Keela Eral' },
  { from: '2026', to: 'Present', role: 'Assistant Professor', institution: 'Sri S. Ramasamy Naidu Memorial College', city: 'Sattur', current: true },
]

/* Optional fields: publisher, year, link, description.
   Set `officialCover` to an image path when the real cover is available. */
export const books = [
  { id: 'business-organisation', kind: 'Book', title: 'Business Organisation', isbn: '978-93-87299-10-5', publisher: 'ABC Publication, Delhi', topics: ['Commerce'], colour: '#1546b8', foil: '#ffffff' },
  { id: 'tourism-industry', kind: 'Book chapter', title: 'Tourism Industry – Issues and Challenges in Global Perspective', isbn: '978-93-341-8810-3', topics: ['Commerce'], colour: '#f47b20', foil: '#ffffff' },
  { id: 'emerging-trends', kind: 'Book chapter', title: 'Emerging Trends in Commerce and Management', isbn: '978-81-183819-0-7', topics: ['Commerce'], colour: '#0f8f83', foil: '#ffffff' },
]

/* Research output totals. One mark is drawn per paper. */
export const researchOutput = [
  { id: 'presented', label: 'Research papers presented', count: 30, plus: true },
  { id: 'isbn', label: 'Papers in ISBN edited volumes', count: 17 },
  { id: 'issn', label: 'ISSN journal articles', count: 12 },
  { id: 'scopus', label: 'Scopus-indexed articles', count: 2 },
]

/* Titled papers. Leave empty until real titles are available; each entry:
   { title, category: 'issn' | 'isbn' | 'scopus' | 'presented', journal, year, isbn, issn, doi } */
export const papers = []

/* Research fields and the programmes/publications that connect them. */
export const researchFields = ['Commerce', 'Artificial Intelligence', 'Statistical Analysis', 'Entrepreneurship', 'Education', 'Research Methodology']

export const skills = [
  { name: 'SPSS', group: 'Tools', about: 'Statistical software for analysing survey and research data.', topics: ['Statistical Analysis'] },
  { name: 'AMOS', group: 'Tools', about: 'Software for structural equation modelling and path analysis.', topics: ['Statistical Analysis'] },
  { name: 'Tally', group: 'Tools', about: 'Accounting software for books, vouchers and financial statements.', topics: ['Commerce'] },
  { name: 'Artificial Intelligence', group: 'Research', about: 'AI applied to learning, careers and commerce research.', topics: ['Artificial Intelligence'] },
  { name: 'Statistical Analysis', group: 'Research', about: 'Testing hypotheses and reading patterns in quantitative data.', topics: ['Statistical Analysis'] },
  { name: 'Research Methodology', group: 'Research', about: 'Designing a study, from research question to defensible conclusion.', topics: ['Research Methodology'] },
  { name: 'Data Analysis', group: 'Research', about: 'Preparing, exploring and interpreting research data.', topics: ['Statistical Analysis'] },
  { name: 'Commerce', group: 'Discipline', about: 'The core discipline: business, trade and organisation.', topics: ['Commerce'] },
  { name: 'Financial Applications', group: 'Discipline', about: 'Computer applications for accounting and finance.', topics: [] },
  { name: 'Curriculum Development', group: 'Teaching', about: 'Planning what a course teaches and in what order.', topics: [] },
  { name: 'Outcome-Based Education', group: 'Teaching', about: 'Teaching and assessment designed around what learners should be able to do.', topics: [] },
  { name: 'Digital Teaching', group: 'Teaching', about: 'Teaching with digital tools and platforms.', topics: [] },
  { name: 'Communication', group: 'Teaching', about: 'Presenting ideas clearly to students, peers and public audiences.', topics: ['Life Skills'] },
  { name: 'Student Mentorship', group: 'Teaching', about: 'Guiding students in research, study and careers.', topics: ['Education'] },
]
