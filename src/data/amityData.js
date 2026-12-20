export const campusEvents = [
  {
    id: 'ev-1',
    title: 'Amiphoria: 3-Day Annual College Event',
    category: 'Cultural & Music',
    club: 'Cultural Affairs Council',
    clubId: 'cultural-council',
    date: 'Fri Nov',
    time: '4:00 PM - 10:00 PM',
    venue: 'Main Auditorium & Amphitheatre, Major Arterial Rd',
    status: 'Registration open',
    badge: '🚩 FLAGSHIP',
    attendees: 1240,
    deadline: 'Nov 18, 2026',
    description: 'Annual 3-day college event.',
    tags: ['Music', 'Dance', 'All Amity', 'Inter-College'],
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
    organizer: 'Amity Cultural Council',
    verified: true
  },
  {
    id: 'ev-2',
    title: 'HackAmity: Genesis Hackathon',
    category: 'Coding & Tech',
    club: 'CodeForge & GDG on Campus',
    clubId: 'codeforge',
    date: 'Sat Nov',
    time: '9:00 AM IST onwards',
    venue: 'Computer Science Block Lab 402 & Hybrid Discord',
    status: 'Filling fast',
    badge: 'PRIZES ₹1.5L',
    attendees: 380,
    deadline: 'Nov 25, 2026',
    description: 'Build high-impact AI agents, campus tools, and decentralized apps. Mentorship from Silicon Valley and Bangalore engineers. Free pizza, caffeine, and cloud credits for all qualified teams.',
    tags: ['AI/ML', 'Web3', 'Hardware', 'Swag'],
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    organizer: 'CodeForge',
    verified: true
  },
  {
    id: 'ev-3',
    title: 'Acoustic Unplugged & Open Mic Evening',
    category: 'Music',
    club: 'Rhythm Room 🎵 Music Society',
    clubId: 'rhythm-room',
    date: 'Wed Nov',
    time: '5:30 PM - 8:00 PM',
    venue: 'Cafeteria Lawn Steps',
    status: 'Upcoming',
    badge: 'FREE ENTRY',
    attendees: 215,
    deadline: 'Nov 17, 2026',
    description: 'Bring your guitars, cajóns, original poetry, and soulful vocals under the twilight campus sky. Coffee vouchers for all performers.',
    tags: ['Acoustic', 'Vocal', 'Campus Vibe'],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    organizer: 'Rhythm Room',
    verified: true
  },
  {
    id: 'ev-4',
    title: 'VentureSprint: Pitch Your Startup to Angel Alumni',
    category: 'Entrepreneurship',
    club: 'E-Cell Amity Kolkata (E-Cell Ekatvam)',
    clubId: 'e-cell',
    date: 'Thu Dec',
    time: '2:30 PM - 6:00 PM',
    venue: 'Seminar Hall B, Block A',
    status: 'Registration open',
    badge: 'INCUBATION',
    attendees: 160,
    deadline: 'Nov 30, 2026',
    description: 'Present your early-stage venture or side project before founders who graduated from Amity Kolkata and are now backed by top VCs.',
    tags: ['Startups', 'Pitch', 'Funding', 'Mentorship'],
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80',
    organizer: 'Ekatvam E-Cell',
    verified: true
  }
];

export const campusClubs = [
  {
    id: 'codeforge',
    name: 'CodeForge',
    tagline: 'Code, build, ship, repeat. Developers of Amity.',
    category: 'Coding and technology',
    membersCount: 640,
    lead: 'Debjit Mukherjee (B.Tech CSE 2027)',
    verified: true,
    avatar: '💻',
    activeEvents: 3,
    color: '#3B3BFF',
    openRoles: 'Frontend Dev, Core Event Organizer, UI/UX Lead',
    tags: ['Next.js', 'Python', 'AI Hackathons', 'Open Source'],
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=1000&fit=crop&q=80',
    instagram: '@codeforge_amity',
    description: 'Home for engineers, hackers, designers, and open-source contributors at Amity University Kolkata. We build campus tools, host hackathons, and mentor juniors.'
  },
  {
    id: 'rhythm-room',
    name: 'Rhythm Room 🎵 Music Society',
    tagline: 'Rhythms of Action, melodies of Kolkata.',
    category: 'Music',
    membersCount: 412,
    lead: 'Srijita Roy (B.Sc Psych 2026)',
    verified: true,
    avatar: '🎸',
    activeEvents: 2,
    color: '#1A1A8C',
    openRoles: 'Bassist, Drummer, Sound & Console Tech',
    tags: ['Acoustic', 'Battle of Bands', 'Choir', 'Live Sound'],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=1000&fit=crop&q=80',
    instagram: '@rhythmroom_amity',
    description: 'The official music band & choir of Amity Kolkata. Winners of multiple state-level inter-college battle of bands.'
  },
  {
    id: 'e-cell',
    name: 'E-Cell Ekatvam',
    tagline: 'Igniting entrepreneurial fire across Action Area II.',
    category: 'Entrepreneurship',
    membersCount: 520,
    lead: 'Aryan Bose (BBA 2026)',
    verified: true,
    avatar: '🚀',
    activeEvents: 1,
    color: '#000000',
    openRoles: 'Corporate Relations, Sponsorship Head, Content Writer',
    tags: ['Startups', 'Pitch Deck', 'Venture Capital', 'Networking'],
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=1000&fit=crop&q=80',
    instagram: '@ecell_amitykolkata',
    description: 'Fostering innovation, student ventures, incubation support, and founder masterclasses with alumni networks.'
  },
  {
    id: 'dramatics',
    name: 'NatyaRang 🎭 Dramatics Society',
    tagline: 'Street plays, stage drama, and raw campus truth.',
    category: 'Dance and performing arts',
    membersCount: 290,
    lead: 'Rishi Sen (BA J&MC 2027)',
    verified: true,
    avatar: '🎭',
    activeEvents: 2,
    color: '#3B3BFF',
    openRoles: 'Scriptwriter, Stage Actor, Props Coordinator',
    tags: ['Street Plays', 'Mime', 'Stage Drama', 'Scriptwriting'],
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=1000&fit=crop&q=80',
    instagram: '@natyarang_auk',
    description: 'Street nukkad natak, mime, theatre productions, and annual inter-university drama competitions.'
  },
  {
    id: 'lenscrafters',
    name: 'Aperture 📸 Media & Photography',
    tagline: 'Capturing every light, smile, and moment at Amity.',
    category: 'Photography and media',
    membersCount: 310,
    lead: 'Ananya Guha (B.Des 2026)',
    verified: true,
    avatar: '📸',
    activeEvents: 1,
    color: '#1A1A8C',
    openRoles: 'Videographer, Colorist, Drone Pilot',
    tags: ['Cinematography', 'Portraits', 'Fest Coverage', 'Editing'],
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&h=1000&fit=crop&q=80',
    instagram: '@aperture_auk',
    description: 'The visual chroniclers of Amity University Kolkata. Responsible for official fest coverage, portraits, and short films.'
  },
  {
    id: 'rotaract',
    name: 'Rotaract Club of Amity Kolkata',
    tagline: 'Service above self, impact within Newtown & beyond.',
    category: 'Social impact and volunteering',
    membersCount: 480,
    lead: 'Tanmay Das (Law 2026)',
    verified: true,
    avatar: '🌱',
    activeEvents: 2,
    color: '#3B3BFF',
    openRoles: 'Community Outreach Lead, Blood Drive Coordinator',
    tags: ['Social Impact', 'Green Campus', 'Blood Drives', 'Community'],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop&q=80',
    instagram: '@rotaract_auk',
    description: 'Dedicated to impactful social campaigns, green campus initiatives, book drives, and blood donation camps.'
  }
];

export const opportunities = [
  {
    id: 'op-1',
    title: 'Campus Ambassador & Lead Organizer 🚀 TEDxAmityKolkata 2027',
    source: 'Official TEDx Licensee Board',
    category: 'Campus ambassador roles',
    type: 'Leadership & Certificate',
    deadline: 'Nov 22, 2026',
    verified: true,
    stipend: 'Certificate + Letter of Recommendation + All-Access Pass',
    eligibility: 'All years (UG/PG)',
    description: 'Represent TEDx across departments, organize speaker curation sessions, and coordinate production logistics.'
  },
  {
    id: 'op-2',
    title: 'Frontend React/Tailwind Intern (Campus Tech Stack)',
    source: 'Afterclass Core Team / Amity Incubation Center',
    category: 'Internships',
    type: '3-Month Paid Internship',
    deadline: 'Nov 29, 2026',
    verified: true,
    stipend: '₹8,000 / month + Mentorship',
    eligibility: 'CSE, IT, BCA, MCA students',
    description: 'Work directly on the production Afterclass web application, building student features, real-time event check-ins, and club leader consoles.'
  },
  {
    id: 'op-3',
    title: 'Auditions: Lead Vocalists & Electric Bassists',
    source: 'Rhythm Room',
    category: 'Auditions',
    type: 'Club Recruitment',
    deadline: 'Nov 19, 2026',
    verified: true,
    stipend: 'Performance Honorarium for Inter-state Fests',
    eligibility: 'Open to all enrolled Amity Kolkata students',
    description: 'Prepare 1 English or Hindi acoustic piece (2 minutes). Stage trial followed by impromptu jamming round.'
  },
  {
    id: 'op-4',
    title: 'Smart Bengal Hackathon 2026 Team Selection',
    source: 'Department of Computer Science & Engineering',
    category: 'Competitions and hackathons',
    type: 'State-level Hackathon',
    deadline: 'Dec 05, 2026',
    verified: true,
    stipend: 'College-sponsored travel & stay for finals',
    eligibility: 'Teams of 4 (Minimum 1 female candidate mandatory)',
    description: 'Solve real civic and sustainability problems for West Bengal municipalities. Top teams represent Amity Kolkata.'
  }
];

export const notices = [
  {
    id: 'not-1',
    title: 'Amiphoria 2026 Event Card Is Now Live',
    source: 'Afterclass Team',
    badge: 'EVENT UPDATE',
    date: 'Dec 19, 2026',
    timestamp: '6:15 PM',
    pinned: true,
    priority: 'high',
    content: 'Amiphoria (Annual 3-day college event) is now featured on the Events tab. Want your own event listed? Tap "List your own event" from Home or Events to add it via your profile.'
  },
  {
    id: 'not-2',
    title: 'New Dedicated Events Tab & Smoother Mobile UI',
    source: 'Afterclass Team',
    badge: 'PLATFORM UPDATE',
    date: 'Dec 19, 2026',
    timestamp: '5:40 PM',
    pinned: true,
    priority: 'medium',
    content: 'Home and Events are now separate tabs across desktop and mobile. We also refreshed the bottom navbar with smooth tab transitions and moved Notices to the top bell icon on phones.'
  },
  {
    id: 'not-3',
    title: 'Dhanda & Club Drops Now Feed Into Notices',
    source: 'Afterclass Team',
    badge: 'COMMUNITY UPDATE',
    date: 'Dec 19, 2026',
    timestamp: '4:20 PM',
    pinned: false,
    priority: 'normal',
    content: 'Whenever the community adds something new ✨ events, clubs, Dhanda businesses, opportunities, or platform updates, it appears right here with the date and timestamp.'
  }
];

export const testimonials = [
  {
    quote: "“Before Afterclass, nobody knew when auditions happened unless you were in the right WhatsApp group with 1,000 muted notifications. Now 400+ people showed up to our jam session.”",
    author: "SRIJITA ROY",
    role: "PRESIDENT, RHYTHM ROOM",
    dept: "PSYCHOLOGY '26",
    handle: "@srijita_rhythm"
  },
  {
    quote: "“The electric simplicity is unmatched. Everything feels instant, tactile, and strictly about campus culture without the bureaucratic noise of old university portals.”",
    author: "DEBJIT MUKHERJEE",
    role: "HEAD OF TECH, CODEFORGE",
    dept: "B.TECH CSE '27",
    handle: "@debjit_codes"
  },
  {
    quote: "“We filled our hackathon registration cap in 48 hours. The verified badges mean students actually trust our event dates and don't suspect spam.”",
    author: "ARYAN BOSE",
    role: "FOUNDER, EKATVAM E-CELL",
    dept: "BBA '26",
    handle: "@aryan_ekatvam"
  },
  {
    quote: "“It brings the actual soul of Amity Kolkata to life. You walk into campus knowing exactly which lawn has an open mic and where the robotics lab is buzzing tonight.”",
    author: "ANANYA GUHA",
    role: "LEAD CURATOR, APERTURE MEDIA",
    dept: "B.DES '26",
    handle: "@ananya_lens"
  }
];

export const studentBusinesses = [
  {
    id: 'dhanda-1',
    name: 'Crumb & Co. Cookies',
    founder: 'Riya & Kabir (BBA 2026)',
    businessType: 'Home Bakery',
    category: 'Bakery & Cookies',
    badge: 'FRESH DAILY',
    icon: '🍪',
    tagline: 'Gooey chocolate chunk, red velvet & lotus biscoff cookies baked warm every evening near hostel gates.',
    priceRange: '₹90 - ₹280',
    instagram: '@crumbandco.amity',
    phone: '+91 98300 12345',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=960&h=540&q=80',
    logo: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=240&h=240&q=80',
    verified: true
  }
];


