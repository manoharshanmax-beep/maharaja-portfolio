/* ------------------------------------------------------------------
   ACADEMIC ARCHIVE: programmes, activities and awards.
   Source: Dr. M. Maharaja's resume. Dates and names are as printed there.
   Optional fields can be left out; the site shows only what exists.

   Lecture:  { title, topics, type, institution, location, date, glyph, details }
   Activity: { title, organiser, date, details }
   Award:    { title, placement, organiser, date, symbol }
   The year used by the filters is read from `date`.
------------------------------------------------------------------- */
const withYear = (xs) => xs.map((x) => ({ ...x, year: x.year ?? String(x.date || '').match(/\d{4}/)?.[0] }))
const list = (rows) => withYear(rows.map(([title, organiser, date, details]) => ({ title, organiser, date, details })))

const GVN = 'G. Venkataswamy Naidu College, Kovilpatti'
const DBC = 'Don Bosco College of Arts & Science, Keela Eral'
const SRNM = 'Sri S. Ramasamy Naidu Memorial College, Sattur'
const ISRT = 'Institute for Scholarly Research and Training, Chennai'
const JP = 'JP College of Arts & Science'

const AI = 'Artificial Intelligence', COM = 'Commerce', EDU = 'Education', STAT = 'Statistical Analysis', RM = 'Research Methodology', ENT = 'Entrepreneurship', LIFE = 'Life Skills'

/* Newest first */
export const lectures = withYear([
  { title: 'AI Tools for Modern Accountants and Financial Analysts', topics: [AI, COM], glyph: '₹', type: 'Workshop', institution: 'Einstein College of Arts and Science', location: 'Tirunelveli', date: '25 September 2026', details: 'One-day workshop organised by the Department of Commerce (Corporate Secretaryship).' },
  { title: 'Empowering Students with Future Skills and Digital Intelligence', topics: [EDU, LIFE], glyph: '@', type: 'Seminar', institution: 'Muslim Arts College', location: 'Thiruvithamcode, Kanyakumari', date: '17 February 2026', details: 'National seminar organised by the Department of Commerce (CS).' },
  { title: 'Smart Skills for the Digital Era', topics: [EDU, LIFE], glyph: '&', type: 'Hands-on training', institution: 'Sri S. Ramasamy Naidu Memorial College', location: 'Sattur, Virudhunagar', date: '20 August 2025', details: 'Hands-on training programme organised by the Department of Commerce (CA).' },
  { title: 'AI-Driven Commerce Research: Smarter Projects with SPSS', topics: [AI, COM, STAT, RM], glyph: 'Cr', type: 'Hands-on training', institution: JP, location: 'Ayikudy, Tenkasi', date: '30 July 2025', details: 'Hands-on training programme organised by the Department of Commerce.' },
  { title: 'Next-Gen Entrepreneurship: Using AI & Digital Platforms to Dominate Import-Export Markets in India', topics: [ENT, COM, AI], glyph: '$', type: 'Seminar', institution: 'Sri Ram Nallamani Yadava College of Arts & Science', location: 'Tirunelveli', date: '19 July 2025', details: 'Seminar organised by the Department of Commerce PA & CS.' },
  { title: 'Unlocking Research Potential: Hands-on Training', topics: [RM, STAT], glyph: 'Dr', type: 'Workshop', institution: 'P.S.R. Arts & Science College', location: 'Sivakasi', date: '27 February 2025', details: 'Workshop organised by the Department of Business Administration.' },
  { title: 'Exploring AI for Students: Hands-on Training with a Research Lens', topics: [AI, EDU, RM], glyph: '#', type: 'Hands-on training', institution: JP, location: 'Ayikudy, Tenkasi', date: '13 February 2025', details: 'Hands-on training programme organised by the PG Department of Commerce.' },
  { title: 'AI for Career Guidance: Preparing Commerce Students for the Future', topics: [AI, COM, EDU], glyph: '%', type: 'Expert session', institution: JP, location: 'Ayikudy, Tenkasi', date: '29 August 2024', details: 'Expert session organised by the Department of Commerce (Gen) “A”.' },
  { title: 'Life Skills', topics: [LIFE], glyph: '€', type: 'Guest lecture', institution: 'S.S. Duraisamy Nadar College', location: 'Kovilpatti', date: '12 July 2019', details: 'Guest lecture at the Department of Business Administration.' },
  { title: 'Innovative Strategies of Modern Commerce', topics: [COM], glyph: '₹', type: 'Guest lecture', institution: 'Don Bosco College of Arts & Science', location: 'Keela Eral', date: '28 February 2019' },
  { title: 'Motivational Speech to NSS Students', topics: [LIFE], glyph: '£', type: 'Motivational speech', institution: 'Government Arts & Science College', location: 'Kovilpatti', date: '9 October 2018' },
])

export const activities = [
  {
    category: 'Academic Programme Leadership',
    items: list([
      ['Teaching and Research in the Digital Era', DBC, '17–21 March 2025', 'Organising Secretary. Five-day national level online Faculty Development Programme.'],
      ['Entrepreneurship and Start-Up Culture: Nurturing Innovation and Growth', DBC, '21 July 2023', 'Organising Secretary. International conference.'],
      ['Research Methodology – A Roadmap for Application of Statistical Tools & Techniques for Social Science Research', GVN, '25 June – 1 July 2020', 'Organising Secretary. One-week online Faculty Development Programme.'],
      ['Digital Initiatives for Higher Education', GVN, '4–17 June 2020', 'Organising Secretary. Two-week international online Faculty Development Programme.'],
      ['Teaching-Learning Process in the Digital Epoch', GVN, 'May 2020', 'Organising Secretary. Online quiz.'],
      ['Commerce, Accountancy and GK', GVN, 'May 2020', 'Organising Secretary. E-quiz.'],
      ['FOSS', GVN, '30 April – 4 May 2020', 'Organising Secretary. Five-day online Faculty Development Programme.'],
      ['MOOCs', GVN, '10 September 2018', 'Organising Secretary. Faculty Development Programme.'],
    ]),
  },
  {
    category: 'Strategic Academic Initiatives',
    items: list([
      ['Student development', '', '', 'Skill enhancement, career guidance and employability training.'],
      ['Institutional development', '', '', 'Contributing to academic growth and quality initiatives.'],
      ['Research development', '', '', 'Publications, funded projects and collaborative research.'],
      ['Curriculum design', '', '', 'Aligned with industry needs, the OBE framework and emerging trends.'],
      ['AI-driven learning environments', '', '', 'Innovative teaching and smart education.'],
      ['Academic and departmental applications', '', '', 'Developed for digital transformation.'],
      ['Student admissions', '', '', 'Outreach, branding and value-added academic initiatives.'],
    ]),
  },
  {
    category: 'MMTTC Programmes',
    items: list([
      ['Eighth Refresher Course in Commerce and Management', 'UGC MMTTC, Gandhigram Rural Institute – DBTU, Dindigul', '20 November – 3 December 2025', 'Malaviya Mission Teacher Training Programme (MMTTP), University Grants Commission.'],
      ['Quantum Intelligence: Merging Quantum Computing with Artificial Intelligence for Next-Gen Problem Solving', 'Malaviya Mission Teacher Training Centre and IITDM Kancheepuram', '23–28 August 2025', 'Short Term Programme (STP).'],
    ]),
  },
  {
    category: 'NEP 2020 Training',
    items: list([
      ['NEP (2020) Orientation & Sensitization Programme', 'UGC MMTTC, Aligarh Muslim University, Aligarh', '19–27 September 2025', 'Malaviya Mission Teacher Training Programme (MMTTP), University Grants Commission.'],
    ]),
  },
  {
    category: 'Faculty Development and Training',
    items: list([
      ['Navigating the Nuances of Research', SRNM, '21–28 July 2025', 'Seven-day national level virtual FDP.'],
      ['AI and Google Tools in Education', 'Dynamic Minds Group', '20 July 2025', 'Two-hour workshop.'],
      ['Harnessing Generative AI: Smart Tools for Teaching, Learning, Evaluation & Research', 'St. Joseph’s College (Autonomous), Tiruchirappalli, with Globethics, South Asia Centre', '7–11 July 2025', 'Five-day international virtual FDP.'],
      ['Data Analysis Using SPSS and AMOS for PhD Research and Scholarly Publishing', ISRT, '14–20 June 2025', 'Seven-day national level workshop cum FDP.'],
      ['Empowering Educators for Excellence: From Learning to Leading', 'Don Bosco College, KR Puram, Bengaluru, with St. John’s University and the Institute for International Communication, New York', '17–24 January 2025', 'One-week international FDP.'],
      ['AI-Driven Research Excellence', SRNM, '4–11 November 2024', 'Seven-day self-paced online FDP / capacity building programme.'],
      ['Positive Psychology to Promote Positive Mental Attitude (PMA) and Stress Management with Laughter Therapy', DBC, '28 October 2024', 'One-day FDP.'],
      ['Enhancing the Efficiency of Academic Research Writing through AI Tools', ISRT, '12 October 2024', 'One-day national level online workshop.'],
      ['AI in Teaching and Learning', 'Sacred Heart College (Autonomous), Tirupattur', '30 September – 4 October 2024', 'One-week virtual FDP.'],
      ['Developing 21st Century Skills of Teachers', 'Dr. N.G.P. Institute of Technology, Coimbatore', '15–19 July 2024', 'Faculty Development Programme.'],
      ['Drafting a Research Proposal in the Social Sciences: A Step-by-Step Approach', ISRT, '13 July 2024', 'One-day national level online workshop.'],
      ['Outcome Based Education', 'Velammal College of Engineering and Technology, Madurai, with Allana Institute of Management Sciences, Pune', '1–5 July 2024', 'Five-day international FDP.'],
      ['Empowering Teachers with Multidimensional Teaching Skills', 'St. Claret College, Bengaluru', '15–20 January 2024', 'One-week national level online FDP.'],
      ['Emerging Trends & Challenges in Commerce & Management Education', 'Hindusthan College of Arts & Science', '19–26 September 2023', 'Seven-day national level FDP.'],
      ['Influence of AI in Teaching & Research', 'Hindusthan College of Arts & Science', '4–9 September 2023', 'Five-day national level FDP.'],
      ['Navigating Data Analytics for Research Excellence', 'SRM Institute of Science and Technology', '19–25 June 2023', 'One-week online FDP.'],
      ['21st Century Learning Design, Office 365, One Note', 'Microsoft', '5 July 2020', 'One-day online FDP.'],
      ['Research Methodology – A Roadmap for Application of Statistical Tools & Techniques for Social Science Research', GVN, '25 June – 1 July 2020', 'One-week online FDP.'],
      ['Next-Gen Classroom Teaching and Digital Content Creation', 'Wavoo Wajeeha Women’s College of Arts and Science, Kayalpatnam', '17–19 June 2020', 'Three-day national level FDP.'],
      ['Digital Initiatives for Higher Education', GVN, '4–17 June 2020', 'Two-week international online FDP.'],
      ['Online E-Content Development', GVN, '25–27 May 2020', 'Three-day FDP.'],
      ['Financial Reporting and Taxation Scenario Post Covid-19', 'The Maharaja Sayajirao University, Baroda, and Vadodara Branch of WIRC, ICAI, Gujarat', '14–16 May 2020', 'Three-day FDP.'],
      ['Life after Covid-19 @ Work Place', 'VLB Janakiammal College of Arts and Science, Coimbatore', '14 May 2020', 'One-day FDP.'],
      ['Institutional Governance and Best Practice', 'Mannar Thirumalai Naickar College, Madurai', '13–19 May 2020', 'One-week FDP.'],
      ['Managing Online Classes and Co-Creating MOOCs', 'Teaching Learning Centre, Ramanujan College, University of Delhi', '20 April – 6 May 2020', 'Two-week FDP sponsored by MHRD–PMMMNMTT.'],
      ['Moodle Learning Management System', `${GVN}, and Spoken Tutorial, IIT Bombay`, '30 April – 4 May 2020', 'Five-day online FDP.'],
      ['The Art of Writing and Publishing Research Paper in Reputed Journals', 'S.S. Duraisamy Nadar Mariammal College, Kovilpatti', '22 February 2020', 'One-day FDP.'],
      ['Financial Management, Accounting and Communication for Business', 'Kalasalingam Business School, Krishnankovil', '23–24 December 2019', 'Two-day FDP.'],
      ['Tally ERP 9.0', GVN, '20 July 2019', 'One-day FDP.'],
      ['Living as an Educationalist', GVN, '8 December 2018', 'One-day FDP.'],
      ['MOOCs', GVN, '10 September 2018', 'One-day FDP.'],
    ]),
  },
  {
    category: 'Seminars and Conferences',
    items: list([
      ['Smart Banking for Smart India: Empowering Growth through Innovation and Inclusion', '', '29 August 2025', 'One-day national seminar.'],
      ['Corporate Sustainability – Problems and Prospects', GVN, '20 February 2020', 'National conference sponsored by ICSSR-SRC.'],
      ['Women Empowerment: A Fusion of Media, Literacy, Culture and Society', GVN, '12 February 2020', 'National seminar.'],
      ['Campus to Corporate', 'Rajalakshmi College of Arts and Science', '22 January 2020', 'State level seminar.'],
      ['Customer Relationship Management (CRM)', 'Sri Kaliswari College, Sivakasi', '18 July 2019', 'National conference.'],
      ['National Education Policy 2019 – Tamil Nadu Perspective', 'Pasumpon Muthuramalinga Thevar College, Melaneelithanallur', '13 July 2019', 'Seminar.'],
      ['Ilam Pechalar Maanadu', 'Makkal Sindhanai Peravai, Erode', '11 March 2018'],
      ['Demonetization and Cashless Economy: Its Impact on Economy', '', '19–20 January 2017', 'Two-day national conference.'],
      ['International seminar', 'Sarah Tucker College, Tirunelveli', '2016'],
      ['Recent Trends in E-Marketing', DBC, '16 February 2016', 'State level seminar.'],
      ['Tourism Industry in India – Challenges and Opportunities', GVN, '18 December 2014', 'State level seminar.'],
      ['Medical Textiles – Applications and Opportunities', GVN, '10 October 2014', 'State level seminar.'],
      ['Role of Entrepreneurs in Rural Development', GVN, '9 October 2014', 'State level seminar.'],
      ['Issues and Challenges in Commerce in the Present Global Scenario', `Department of Commerce, ${GVN}`, '31 January 2014', 'One-day national seminar.'],
    ]),
  },
  {
    category: 'Workshops',
    items: list([
      ['Intellectual Capital in Education: Publishing and AI Tools for Teachers', 'Nuclific Education Academy, Coimbatore', '26–27 December 2025', 'Two-day national e-workshop.'],
      ['Self Development', 'Sri Sarada Niketan College of Science for Women, Trichy', '20–21 April 2020', 'Two-day online workshop.'],
      ['Web Apps for Digital Learning and E-Content Development', 'Sri Meenakshi Government Arts College for Women, Madurai', '5 March 2020', 'National workshop sponsored by UGC.'],
      ['Research and Data Analysis using SPSS', 'Pasumpon Muthuramalinga Thevar College, Melaneelithanallur', '30 September – 1 October 2019', 'Two-day national level workshop.'],
      ['Enriching Prospective Teaching Faculty', GVN, '21 February 2017', 'State level workshop.'],
      ['Android Application Development', '', '7 September 2016'],
      ['Computer Hardware and Internet', '', '27 August 2016'],
      ['Essay Writing Competition', GVN, '28 January 2016', 'Participant.'],
      ['Animation', `Department of Computer Science, ${GVN}`, '6 February 2013', 'One-day workshop.'],
      ['Speed Maths', '', '28 September 2012', 'One-day workshop.'],
      ['NET/SET and SPSS workshops', `${GVN}, and Sri SRNM College, Sattur`],
    ]),
  },
  {
    category: 'Academic Webinars',
    items: list([
      ['OBE Framework: Nurturing Graduates towards Employability', 'GTN Arts College, Dindigul', '29 June 2020'],
      ['How to Write Effective Research Paper in Social Science', GVN, '25 June 2020', 'One-day national webinar.'],
      ['Future of Entrepreneurship and Employment Opportunities', 'Nehru Institute of Technology, Coimbatore', '13–15 May 2020', 'Three-day webinar.'],
      ['The Art of Teaching is the Art of Assisting', 'Hindustan College of Arts and Science, Coimbatore', '11 May 2020'],
    ]),
  },
  {
    category: 'Online Certifications',
    items: list([
      ['Introduction to Digital Marketing', 'AICTE'],
      ['Excel for Beginners', 'AICTE'],
      ['Arithmetic Ability', 'Raju’s College, Rajapalayam'],
    ]),
  },
]

/* symbol: the 3D object shown: 'poster' | 'gear' | 'nib' | 'scroll' | 'mask' | 'cup' | 'medal' */
export const awards = withYear([
  { title: 'Best Poster Presentation Award', organiser: 'National level seminar, V.H.N.S.N College, Virudhunagar', symbol: 'poster' },
  { title: 'Maintenance of Electronic Gadgets', placement: 'A+ Grade', organiser: 'Add-on course, Department of Electronics', date: '2013–14', symbol: 'gear' },
  { title: 'State Level Tamil Essay Writing Competition', placement: 'Second Place', date: '2010', symbol: 'nib' },
  { title: 'Tamil Essay Writing Competition', placement: 'Third Place', date: '2015–16', symbol: 'scroll' },
  { title: 'MIME, Intra-Departmental Competition', placement: 'First Place', organiser: 'Department of Commerce', date: '13 September 2013', symbol: 'mask' },
  { title: 'MIME at “Efficacious”', placement: 'Third Place', organiser: 'Intra-departmental competition, Department of Commerce', date: '2 February 2013', symbol: 'mask' },
  { title: 'Connection Competition', placement: 'Second Prize', organiser: `Department of Computer Science, ${GVN}`, date: '14 September 2017', symbol: 'medal' },
  { title: 'Cricket', placement: 'First Prize', organiser: GVN, date: '10 February 2016', symbol: 'cup' },
  { title: 'Kabaddi', placement: 'Second Place', organiser: GVN, date: '2016', symbol: 'medal' },
  { title: 'Dance, Intra-Collegiate Competition', placement: 'First Place', organiser: `Department of English, ${GVN}`, symbol: 'cup' },
])
