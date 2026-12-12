// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  your site — the components read everything from it.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Yashwanth Sanjai S',
  email: 'yashwanth7860@gmail.com',
  github: 'https://github.com/YASHWANTHSANJAI',
  githubUser: 'YASHWANTHSANJAI',
  linkedin: 'https://www.linkedin.com/in/yashwanth-sanjai-ece',
  intro:
    'I’m Yashwanth Sanjai S, a B.Tech Electronics and Communication Engineering student at Kalasalingam Academy of Research and Education. I’m drawn to the hardware underneath everything — embedded systems, VLSI and the circuits that quietly run the modern world.',
};

export const about = [
  'I’ve always been the kind of person who can’t leave a question alone. When something works, I want to know why it works; when it breaks, I want to be the one who finds out where. That habit is what pulled me into Electronics and Communication Engineering.',
  'Today I’m most at home close to the hardware — in embedded systems, in VLSI, and in the logic that sits between a single transistor and a working chip. I like the honesty of hardware: a design either meets its timing or it doesn’t, and getting it right takes patience and precision.',
  'I learn best by doing. I would rather build something, watch it fail, and rebuild it better than only read about it. Every version I make teaches me something the last one couldn’t.',
  'I value clear thinking, steady progress and people who are generous with what they know — and I try to be that person for others too. I’m looking for opportunities to learn from real engineering teams and to contribute to work that makes everyday life a little better.',
];

export const facts = [
  { icon: 'user', label: 'Current role', value: 'B.Tech ECE Student' },
  { icon: 'cap', label: 'Institution', value: 'Kalasalingam Academy of Research and Education' },
  { icon: 'cal', label: 'Graduation', value: 'Class of 2029' },
  { icon: 'chip', label: 'Focus', value: 'Embedded Systems · VLSI · Hardware' },
  { icon: 'signal', label: 'Languages', languages: ['Tamil', 'English', 'Hindi'] },
  { icon: 'check', label: 'Open to', value: 'Internships · Projects · Collaboration' },
];

export const ringSkills = [
  'Verilog HDL', 'CMOS', 'Embedded C', 'Microcontrollers', 'Digital logic', 'Analog circuits',
  'Circuit analysis', 'Sensors', 'UART · I2C · SPI', 'Signals', 'Git', 'Debugging',
];

export const layers = [
  ['L1', 'Physics', 'Semiconductors'],
  ['L2', 'Circuits', 'Analog & digital'],
  ['L3', 'Logic', 'Gates & HDL'],
  ['L4', 'Silicon', 'VLSI design'],
  ['L5', 'Systems', 'Embedded devices'],
];

export const modules = [
  { code: '01 // FOUNDATIONS', state: 'ACTIVE', title: 'Core foundations', text: 'The fundamentals everything else is built on.',
    tags: ['Electrical fundamentals', 'Semiconductor physics', 'Electronic devices', 'Circuit analysis', 'Analog electronics', 'Digital electronics', 'Signals & systems', 'Communication basics'] },
  { code: '02 // SILICON', state: 'PRIMARY', vib: true, title: 'VLSI & digital design', text: 'Turning logic into hardware that could become a chip.',
    tags: ['Verilog HDL', 'CMOS fundamentals', 'Combinational logic', 'Sequential logic', 'FSM design', 'Testbenches & simulation'] },
  { code: '03 // SYSTEMS', state: 'ACTIVE', title: 'Embedded & hardware', text: 'Making hardware sense, decide and respond.',
    tags: ['Embedded systems', 'Microcontrollers', 'Embedded C', 'Sensors & interfacing', 'UART · I2C · SPI', 'Hardware–software integration'] },
  { code: '04 // WORKFLOW', state: 'ACTIVE', title: 'Engineering practice', text: 'The habits that turn an idea into something that works.',
    tags: ['Git & GitHub', 'Reading datasheets', 'Prototyping & breadboarding', 'Debugging & testing', 'Version-by-version iteration', 'Technical documentation', 'Design thinking'] },
  { code: '05 // APPROACH', state: 'ACTIVE', title: 'How I work', text: 'The mindset I bring to every problem.',
    tags: ['First-principles thinking', 'Logical reasoning', 'Analytical thinking', 'Breaking problems down', 'Attention to detail', 'Team collaboration', 'Clear communication', 'Continuous learning'] },
];

// viz: 'radar' | 'ir' | 'wave' | 'shield' | 'book' | 'connect' | 'vault' | 'fix'
// link = GitHub repo (null shows the "Hardware build" badge)  ·  live = optional deployed website
export const projects = [
  {
    viz: 'radar', code: 'MOD-01 // PROXIMITY RADAR', name: 'BlindGuard', sub: 'Vehicle proximity alert system', status: 'Operational · Hardware',
    points: [
      ['The problem', 'Trucks, buses and other heavy vehicles have large blind spots that even their mirrors can’t cover, so drivers often can’t see a bike, car or person close beside them — a common cause of accidents.'],
      ['What it does', 'Watches those blind spots and warns the driver straight away when a vehicle or object comes too close, so they can stop or steer clear before contact.'],
      ['How it works', 'Two ultrasonic sensors mounted on the vehicle’s blind-spot sides send out sound pulses and time the echo to measure distance. An Arduino Uno reads both sensors continuously and triggers a buzzer and warning light once anything crosses the safe-distance threshold.'],
    ],
    tags: ['Arduino Uno', 'Ultrasonic sensors', 'Road safety'], link: null,
  },
  {
    viz: 'ir', code: 'MOD-02 // SANITATION AUTOMATION', name: 'SwachhFlush', sub: 'Self-cleaning public toilet module', status: 'Operational · Hardware',
    points: [
      ['The problem', 'Many people avoid public toilets because they are often unclean and need touching shared handles and flush buttons — which pushes people toward open defecation.'],
      ['What it does', 'Makes the toilet fully hands-free and keeps it clean after every use, encouraging more people to use public toilets and helping reduce open defecation.'],
      ['How it works', 'An IR sensor detects when a user sits down and when they leave. Once the user has left, the controller automatically flushes the toilet and releases water and disinfectant to clean it, ready for the next person — no hand contact needed.'],
    ],
    tags: ['IR sensor', 'Automation', 'Public hygiene'], link: null,
  },
  {
    viz: 'wave', code: 'MOD-03 // VOICE INTERFACE', name: 'Optimus', sub: 'Personal AI voice assistant', status: 'Deployed · GitHub',
    points: [
      ['What it does', 'A desktop assistant that listens for spoken commands, works out what you asked for, carries out the task and answers back out loud.'],
      ['How it works', 'Speech recognition turns your voice into text (on GPU or CPU, with tuned mic sensitivity), the assistant matches it to an action, and text-to-speech replies. A custom orb logo shows its state on screen.'],
      ['Built with', 'Python, speech-to-text and text-to-speech — improved across 12 versions so far.'],
    ],
    tags: ['Python', 'Voice AI', 'Desktop'], link: 'https://github.com/YASHWANTHSANJAI/OPTIMUS',
  },
  {
    viz: 'shield', code: 'MOD-04 // THREAT DEFENSE', name: 'ScamShield', sub: 'Voice scam-checker for elderly people', status: 'Deployed · GitHub',
    points: [
      ['The problem', 'Older people are the main targets of fake SMS, email and phone scams, and many find it hard to judge a suspicious message on their own.'],
      ['What it does', 'They read out or paste the suspicious message, and ScamShield replies by voice with a clear verdict and what to do next.'],
      ['Design rule', 'Cautious by default: a scam message must never be marked safe. Built on Optimus’s speech-to-text and text-to-speech engine.'],
    ],
    tags: ['Python', 'Social impact', 'Accessibility'], link: 'https://github.com/YASHWANTHSANJAI/ScamShield',
  },
  {
    viz: 'book', code: 'MOD-05 // KNOWLEDGE EXCHANGE', name: 'BookCycle', sub: 'Used-textbook donate, exchange & sell app', status: 'Deployed · GitHub',
    points: [
      ['The problem', 'New textbooks are expensive, and many students can’t afford them — while good used books sit unused on other students’ shelves.'],
      ['What it does', 'Lets students donate, exchange or sell used textbooks. Listings can be filtered by school or college, show the exact condition of the book, and the owner sets the price.'],
      ['How it works', 'A buyer sends a request for a book, the owner accepts it and ships the book by parcel — so books keep moving from students who are done with them to students who need them.'],
    ],
    tags: ['App', 'Social impact', 'Education'], link: 'https://github.com/YASHWANTHSANJAI/BookCycle',
  },
  {
    viz: 'connect', code: 'MOD-06 // MENTORSHIP NETWORK', name: 'SeniorConnect', sub: 'College mentorship board for juniors & seniors', status: 'Live · Vercel',
    points: [
      ['The problem', 'First-year students often have doubts they’re too shy or unsure to ask, while seniors who have already been through it are happy to help but have no easy place to do it.'],
      ['What it does', 'Juniors post doubts (even anonymously) and seniors answer or offer a call. Answers can be upvoted and marked as the best answer, calls can be booked in slots, and helpful seniors earn badges and climb a leaderboard. Everything filters by department and year.'],
      ['Built with', 'Firebase Authentication and Firestore for sign-in and live data, deployed on Vercel.'],
    ],
    tags: ['Firebase', 'Web app', 'Community'], link: 'https://github.com/YASHWANTHSANJAI/SeniorConnect', live: 'https://senior-connect-sigma.vercel.app',
  },
  {
    viz: 'vault', code: 'MOD-07 // ACADEMIC LIBRARY', name: 'NoteVault', sub: 'College notes and question-paper library with an AI tutor', status: 'Published · GitHub',
    points: [
      ['The problem', 'Good notes get scattered across WhatsApp groups and are lost every year, and a photo of faint handwriting is hard to read, search or study from.'],
      ['What it does', 'Keeps notes and previous-year question papers in one library organised by college, department, semester and subject. It reads uploaded pages so handwriting becomes searchable, explains the hard parts, and helps students pick what to study.'],
      ['How it works', 'Tesseract OCR reads pages on the device, and a Gemini-powered tutor explains notes in English, Tamil, Hindi, Telugu or Malayalam. Unreadable words are marked [unclear] instead of guessed. Exam Lab finds topics that repeat across past papers. Firebase handles sign-in and data.'],
    ],
    tags: ['React', 'Firebase', 'OCR', 'AI tutor'], link: 'https://github.com/YASHWANTHSANJAI/NoteVault',
  },
  {
    viz: 'fix', code: 'MOD-08 // CAMPUS ACCOUNTABILITY', name: 'CampusFix', sub: 'Hostel and campus complaint tracker', status: 'Demo · GitHub',
    points: [
      ['The problem', 'Hostel complaints get lost in registers, so a broken fan or a leaking tap can stay unfixed for weeks and nobody can see how long it has been waiting.'],
      ['What it does', 'Students report a problem with a photo and room number. Maintenance staff and wardens update the status, and everyone sees a public days-pending count that turns red once a complaint is overdue.'],
      ['How it works', 'Role-based logins give students, staff and wardens their own interactive dashboards. Similar open complaints are suggested before a duplicate is filed, and the whole app is keyboard-first with a command palette and remappable shortcuts. Demo mode runs with no setup; Firebase Auth and Firestore are built in.'],
    ],
    tags: ['React', 'Firebase', 'Dashboards', 'Social impact'], link: 'https://github.com/YASHWANTHSANJAI/CampusFix',
  },
];

export const training = [
  { cat: 'VLSI', title: 'Verilog HDL', text: 'Describing digital circuits in code — modules, always blocks and writing testbenches to simulate and verify designs.' },
  { cat: 'VLSI', title: 'CMOS & VLSI design', text: 'How transistors form logic gates, and how gates are combined, sized and laid out to build integrated circuits.' },
  { cat: 'Digital', title: 'Digital logic design', text: 'Boolean algebra, combinational and sequential circuits, flip-flops, counters and finite state machines.' },
  { cat: 'Digital', title: 'Static timing & verification', text: 'Why setup and hold times matter, and how designs are checked to make sure they work at the target clock speed.' },
  { cat: 'Embedded', title: 'Embedded C', text: 'Programming microcontrollers close to the hardware — registers, bit manipulation, interrupts and timers.' },
  { cat: 'Embedded', title: 'Microcontrollers & interfacing', text: 'Connecting sensors, displays and modules over GPIO, UART, I2C and SPI to build working embedded systems.' },
  { cat: 'Electronics', title: 'Analog circuits', text: 'Diodes, transistors, amplifiers and op-amps — the building blocks behind every real-world signal.' },
  { cat: 'Comms', title: 'Signals & communication systems', text: 'How signals are represented, filtered, modulated and transmitted from one point to another.' },
  { cat: 'IBM', amber: true, status: 'IN PROGRESS', title: 'Enterprise Design Thinking', text: 'IBM’s practitioner pathway for user-centred problem solving: understand the user, frame the real problem, iterate.' },
  { cat: 'Self-paced', amber: true, status: 'IN PROGRESS', title: 'IBM SkillsBuild & Scaler Topics', text: 'Self-paced courses that strengthen my programming fundamentals and broader technology skills.' },
];

export const sections = [
  ['home', '00', 'Home'],
  ['about', '01', 'About'],
  ['skills', '02', 'Skills'],
  ['projects', '03', 'Projects'],
  ['learning', '04', 'Learning'],
  ['contact', '05', 'Contact'],
];
