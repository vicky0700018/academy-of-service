// Demo content for the Police Academy portfolio site. Everything here is sample data,
// editable from the admin panel and stored in the visitor's browser.

export interface Settings {
  name: string;
  tagline: string;
  academyType: string;
  logoUrl: string;
  phone: string;
  email: string;
  location: string;
  mapUrl: string;
  officeHours: string;
  instagram: string;
  whatsapp: string;
  callNumber: string;
  facebook: string;
  youtube: string;
  linkedin: string;
  footerAbout: string;
  footerNote: string;
}
export interface About {
  intro: string;
  introImage: string;
  secondaryImage: string;
  vision: string;
  mission: string;
  history: string;
  historyImage: string;
}
export interface Director {
  name: string;
  title: string;
  photo: string;
  quote: string;
  message: string;
  profile: string;
}
export interface Admissions {
  intro: string;
  eligibility: string[];
  process: string[];
  documents: string[];
}
export interface Banner {
  id: string;
  image: string;
  alt: string;
  heading: string;
  text: string;
  cta1Label: string;
  cta1Link: string;
  cta2Label: string;
  cta2Link: string;
}
export interface ValueItem {
  id: string;
  title: string;
  text: string;
}
export interface FocusArea {
  id: string;
  title: string;
  text: string;
  icon: string;
}
export interface Program {
  id: string;
  title: string;
  summary: string;
  description: string;
  duration: string;
  level: string;
  image: string;
  alt: string;
  outcomes: string[];
  modules: string[];
}
export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  department: string;
  qualifications: string;
  bio: string;
  photo: string;
}
export interface Facility {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}
export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  category: string;
  location: string;
  summary: string;
  description: string;
  image: string;
  alt: string;
}
export interface Notice {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  body: string;
}
export interface GalleryCategory {
  id: string;
  name: string;
}
export interface GalleryImage {
  id: string;
  image: string;
  caption: string;
  alt: string;
  category: string;
}
export interface Milestone {
  id: string;
  year: string;
  title: string;
  text: string;
}
export interface Stat {
  id: string;
  value: string;
  label: string;
}
export interface Faq {
  id: string;
  question: string;
  answer: string;
}
export interface HomeSection {
  id: string;
  type: string;
  title: string;
  subtitle: string;
  body: string;
  enabled: boolean;
  order: number;
}
export const ENQUIRY_STATUSES = ["New", "Contacted", "Resolved"] as const;
export interface Enquiry {
  id: string;
  type: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  date: string;
}

export interface SiteData {
  settings: Settings;
  about: About;
  director: Director;
  admissions: Admissions;
  banners: Banner[];
  sections: HomeSection[];
  values: ValueItem[];
  focusAreas: FocusArea[];
  programs: Program[];
  faqs: Faq[];
  faculty: FacultyMember[];
  facilities: Facility[];
  events: EventItem[];
  notices: Notice[];
  galleryCategories: GalleryCategory[];
  gallery: GalleryImage[];
  milestones: Milestone[];
  stats: Stat[];
  enquiries: Enquiry[];
}

export const SECTION_TYPES = [
  "intro",
  "focus",
  "director",
  "programs",
  "facilities",
  "faculty",
  "events",
  "news",
  "gallery",
  "milestones",
  "cta",
  "contact",
  "custom",
];

const img = (name: string) => `/images/${name}.jpg`;

export const defaultData: SiteData = {
  settings: {
    name: "Police Academy",
    tagline: "Discipline. Integrity. Service.",
    academyType: "Police training and educational institution (demo)",
    logoUrl: "",
    phone: "+91 00000 00000",
    email: "info@example.com",
    location: "Demo Campus Road, Sample City, India",
    mapUrl: "",
    officeHours: "Monday to Saturday, 9:00 am – 5:00 pm",
    instagram: "",
    whatsapp: "",
    callNumber: "",
    facebook: "",
    youtube: "",
    linkedin: "",
    footerAbout:
      "A demonstration website for a professional training institution focused on leadership, discipline, education and public service.",
    footerNote:
      "Demo website with sample content. Not affiliated with any government body or police organisation.",
  },
  about: {
    intro:
      "Police Academy is presented here as a residential training institution where classroom learning, physical conditioning and community engagement work together. Trainees follow a structured day that balances study, drill, reflection and service, guided by experienced instructors.\n\nThis text is sample content for demonstration and can be replaced from the admin panel.",
    introImage: img("about-building"),
    secondaryImage: img("about-assembly"),
    vision:
      "To be a respected centre of learning that prepares principled, capable and compassionate professionals for public service.",
    mission:
      "To provide rigorous education and training in law, ethics, leadership and fitness, and to nurture a lifelong commitment to integrity and community.",
    history:
      "The academy's story is told here with sample milestones: a modest beginning with a single classroom block, steady growth of the campus and curriculum, and a continuing focus on modern teaching methods. Replace this passage with the institution's real history.",
    historyImage: img("hero-campus"),
  },
  director: {
    name: "Director Name (Demo)",
    title: "Founder & Director",
    photo: img("about-director"),
    quote: "Character is built in the quiet hours of practice, long before it is tested in service.",
    message:
      "Welcome to our academy. Every trainee who walks through our gates brings a wish to serve. Our task is to give that wish structure: knowledge of the law, respect for every citizen, physical readiness and the habit of honest reflection.\n\nWe ask a great deal of our trainees, and we give a great deal in return. I invite you to explore our programmes and visit the campus.",
    profile:
      "Sample profile: an educator with a background in training design and institutional leadership. Replace this text with the director's real biography.",
  },
  admissions: {
    intro:
      "Admissions follow a transparent, step-by-step process. The details below are sample guidance for this demo and should be replaced with the academy's actual requirements.",
    eligibility: [
      "Completed higher secondary education (10+2) or equivalent",
      "Age between 18 and 25 years at the time of application",
      "Good physical health, confirmed by a medical certificate",
      "Clear conduct record and a commitment to residential training",
    ],
    process: [
      "Submit an admission enquiry online or at the campus office",
      "Receive the prospectus and application form",
      "Appear for the written aptitude assessment",
      "Attend the physical fitness assessment and personal interview",
      "Document verification and confirmation of admission",
    ],
    documents: [
      "Mark sheets and certificates of qualifying examinations",
      "Government-issued photo identity proof",
      "Proof of date of birth",
      "Recent passport-size photographs",
      "Medical fitness certificate",
    ],
  },
  banners: [
    {
      id: "campus",
      image: img("hero-campus"),
      alt: "Academy campus building with lawns and training grounds at golden hour",
      heading: "Discipline. Integrity. Service.",
      text: "Explore a professional training environment focused on leadership, discipline, education and public service.",
      cta1Label: "Explore Training Programs",
      cta1Link: "/training",
      cta2Label: "Admission Enquiry",
      cta2Link: "/admissions",
    },
    {
      id: "classroom",
      image: img("hero-classroom"),
      alt: "Instructor teaching trainees in a bright lecture hall",
      heading: "Learning That Shapes Judgement.",
      text: "Classroom education in law, ethics and communication, led by experienced instructors.",
      cta1Label: "Explore Training Programs",
      cta1Link: "/training",
      cta2Label: "Admission Enquiry",
      cta2Link: "/admissions",
    },
    {
      id: "parade",
      image: img("hero-parade"),
      alt: "Trainees marching in formation on the parade ground at sunrise",
      heading: "Strength Through Practice.",
      text: "Parade-ground fitness and ceremonial training that build stamina, teamwork and pride.",
      cta1Label: "Explore Training Programs",
      cta1Link: "/training",
      cta2Label: "Admission Enquiry",
      cta2Link: "/admissions",
    },
  ],
  sections: [
    { id: "s-intro", type: "intro", title: "A Tradition of Learning and Service", subtitle: "About the Academy", body: "", enabled: true, order: 1 },
    { id: "s-focus", type: "focus", title: "Six Pillars of Training", subtitle: "What We Teach", body: "", enabled: true, order: 2 },
    { id: "s-director", type: "director", title: "Director's Message", subtitle: "Leadership", body: "", enabled: true, order: 3 },
    { id: "s-programs", type: "programs", title: "Training Programs", subtitle: "Education & Development", body: "Structured courses that combine study, practice and reflection.", enabled: true, order: 4 },
    { id: "s-facilities", type: "facilities", title: "Campus Facilities", subtitle: "Life on Campus", body: "", enabled: true, order: 5 },
    { id: "s-faculty", type: "faculty", title: "Faculty & Instructors", subtitle: "Our People", body: "", enabled: true, order: 6 },
    { id: "s-events", type: "events", title: "Upcoming Events & Schedules", subtitle: "Calendar", body: "", enabled: true, order: 7 },
    { id: "s-news", type: "news", title: "Latest News & Notices", subtitle: "Notice Board", body: "", enabled: true, order: 8 },
    { id: "s-gallery", type: "gallery", title: "Moments From Campus", subtitle: "Gallery", body: "", enabled: true, order: 9 },
    { id: "s-milestones", type: "milestones", title: "Academy Milestones", subtitle: "Our Journey", body: "", enabled: true, order: 10 },
    { id: "s-cta", type: "cta", title: "Begin Your Journey of Service", subtitle: "Admissions", body: "Speak to our admissions desk about eligibility, schedules and the application process.", enabled: true, order: 11 },
    { id: "s-contact", type: "contact", title: "Visit or Write to Us", subtitle: "Contact", body: "", enabled: true, order: 12 },
  ],
  values: [
    { id: "v1", title: "Discipline", text: "Consistency in conduct, time and effort." },
    { id: "v2", title: "Integrity", text: "Honesty in every decision, seen or unseen." },
    { id: "v3", title: "Service", text: "Putting the community's needs first." },
    { id: "v4", title: "Respect", text: "Dignity for every person, without exception." },
  ],
  focusAreas: [
    { id: "f1", title: "Physical Fitness", text: "Daily conditioning, endurance and team sports.", icon: "activity" },
    { id: "f2", title: "Law & Ethics Education", text: "Foundations of law, rights and ethical decision-making.", icon: "scale" },
    { id: "f3", title: "Leadership", text: "Leading small teams with clarity and calm.", icon: "flag" },
    { id: "f4", title: "Communication", text: "Listening, report writing and public interaction.", icon: "message" },
    { id: "f5", title: "Community Service", text: "Outreach projects with schools and neighbourhoods.", icon: "heart" },
    { id: "f6", title: "Professional Development", text: "Digital skills, first aid and continuous learning.", icon: "award" },
  ],
  programs: [
    {
      id: "foundation-course",
      title: "Foundation Training Course",
      summary: "A broad introduction to law, ethics, fitness and public service.",
      description:
        "The foundation course introduces trainees to the knowledge and habits expected of a public service professional. Mornings begin with physical training, followed by classroom sessions and supervised practice.",
      duration: "12 months",
      level: "Entry level",
      image: img("hero-classroom"),
      alt: "Trainees attending a classroom session",
      outcomes: [
        "Understand core principles of law and citizens' rights",
        "Demonstrate physical fitness standards",
        "Write clear, accurate reports",
        "Work effectively in a team",
      ],
      modules: ["Introduction to Law", "Ethics and Conduct", "Physical Training", "Communication Skills", "First Aid"],
    },
    {
      id: "physical-fitness",
      title: "Physical Fitness & Drill",
      summary: "Progressive conditioning, drill and team sports for lasting fitness.",
      description:
        "A structured fitness programme that builds endurance, strength and coordination through running, obstacle training, drill and sport, with attention to injury prevention and nutrition.",
      duration: "6 months",
      level: "All trainees",
      image: img("program-fitness"),
      alt: "Trainees running together on an athletics track",
      outcomes: ["Improve endurance and strength", "Perform ceremonial drill with precision", "Apply safe training and recovery practices"],
      modules: ["Endurance Running", "Obstacle Training", "Ceremonial Drill", "Team Sports", "Nutrition Basics"],
    },
    {
      id: "law-and-ethics",
      title: "Law & Ethics Education",
      summary: "Seminar-led study of law, rights and ethical decision-making.",
      description:
        "Through lectures, case discussions and role play, trainees learn to apply legal principles fairly and to reason through ethical dilemmas they may face in public service.",
      duration: "4 months",
      level: "Intermediate",
      image: img("program-law"),
      alt: "Trainees and an instructor discussing law books around a table",
      outcomes: ["Explain key legal concepts in plain language", "Analyse case studies from multiple viewpoints", "Recognise and resolve ethical dilemmas"],
      modules: ["Constitutional Basics", "Human Rights", "Case Study Seminars", "Ethics in Practice"],
    },
    {
      id: "leadership-communication",
      title: "Leadership & Communication",
      summary: "Practical leadership, public speaking and community interaction.",
      description:
        "A professional development course for trainees preparing to lead small teams. It covers briefing skills, conflict de-escalation through dialogue, and respectful public interaction.",
      duration: "3 months",
      level: "Advanced",
      image: img("gallery-seminar"),
      alt: "Guest speaker addressing trainees in a seminar hall",
      outcomes: ["Brief and debrief a team clearly", "Communicate calmly under pressure", "Plan a community outreach activity"],
      modules: ["Team Leadership", "Public Speaking", "Dialogue and Mediation", "Community Outreach Project"],
    },
  ],
  faqs: [
    { id: "q1", question: "When do admissions open?", answer: "Sample answer: admission enquiries are accepted throughout the year, with intakes announced on the notice board." },
    { id: "q2", question: "Is the programme residential?", answer: "Sample answer: yes, trainees stay on campus for the duration of their course." },
    { id: "q3", question: "Is there a fitness test?", answer: "Sample answer: applicants take a basic fitness assessment as part of the selection process." },
    { id: "q4", question: "How will I hear back after an enquiry?", answer: "In this demo, enquiries are saved only in your browser. On a live website the admissions desk would reply by phone or email." },
  ],
  faculty: [
    { id: "fa1", name: "Sample Instructor A", role: "Head of Academics", department: "Law & Ethics", qualifications: "LL.M., Ph.D. (sample)", bio: "Sample profile. Teaches constitutional basics and ethics seminars.", photo: "" },
    { id: "fa2", name: "Sample Instructor B", role: "Chief Physical Training Instructor", department: "Physical Training", qualifications: "M.P.Ed., Certified Coach (sample)", bio: "Sample profile. Leads conditioning, drill and sports programmes.", photo: "" },
    { id: "fa3", name: "Sample Instructor C", role: "Senior Lecturer", department: "Communication", qualifications: "M.A. Communication (sample)", bio: "Sample profile. Coaches report writing and public speaking.", photo: "" },
    { id: "fa4", name: "Sample Instructor D", role: "Course Coordinator", department: "Leadership", qualifications: "M.B.A., Training Design Diploma (sample)", bio: "Sample profile. Coordinates leadership labs and outreach projects.", photo: "" },
  ],
  facilities: [
    { id: "fc1", title: "Classrooms", description: "Bright, well-equipped lecture halls and seminar rooms designed for discussion-led learning.", image: img("hero-classroom"), alt: "Lecture hall with trainees and an instructor" },
    { id: "fc2", title: "Library", description: "A quiet reading hall with reference collections in law, ethics, leadership and general studies.", image: img("facility-library"), alt: "Library with tall bookshelves and reading tables" },
    { id: "fc3", title: "Auditorium", description: "A large hall for guest lectures, ceremonies and cultural programmes.", image: img("facility-auditorium"), alt: "Auditorium with blue seats and a wooden stage" },
    { id: "fc4", title: "Fitness Center", description: "Strength and conditioning equipment with supervised training sessions.", image: img("gallery-fitness-center"), alt: "Trainees exercising in the fitness centre" },
    { id: "fc5", title: "Training Grounds", description: "Open grounds for drill, athletics, obstacle training and team sports.", image: img("hero-parade"), alt: "Trainees in formation on the parade ground" },
  ],
  events: [
    { id: "orientation-2027", title: "New Batch Orientation", date: "2027-01-18", time: "9:00 am", category: "Academic", location: "Auditorium", summary: "Welcome session and campus tour for the incoming batch.", description: "Sample event. Incoming trainees meet faculty, receive their schedules and tour the campus facilities.", image: img("facility-auditorium"), alt: "Auditorium prepared for an orientation" },
    { id: "ethics-seminar", title: "Seminar on Ethics in Public Service", date: "2027-02-06", time: "11:00 am", category: "Seminar", location: "Seminar Hall", summary: "Guest lecture and open discussion with trainees.", description: "Sample event. A guest speaker leads a discussion on ethical decision-making, followed by questions from trainees.", image: img("gallery-seminar"), alt: "Guest speaker at a lectern" },
    { id: "sports-meet", title: "Annual Sports Meet", date: "2027-02-20", time: "7:30 am", category: "Sports", location: "Training Grounds", summary: "Athletics and team games across houses.", description: "Sample event. Track events, volleyball and tug-of-war, concluding with a prize distribution.", image: img("gallery-sports"), alt: "Volleyball match during sports day" },
    { id: "fitness-schedule", title: "Fitness Assessment Week", date: "2027-03-08", time: "6:00 am", category: "Training Schedule", location: "Athletics Track", summary: "Quarterly fitness assessments for all trainees.", description: "Sample schedule. Endurance, strength and agility assessments are conducted batch by batch through the week.", image: img("program-fitness"), alt: "Trainees running on the track" },
    { id: "graduation-2026", title: "Graduation Ceremony", date: "2026-11-14", time: "8:00 am", category: "Ceremony", location: "Parade Ground", summary: "Ceremonial parade and certificate presentation.", description: "Sample past event. The outgoing batch marked the completion of training with a ceremonial parade attended by families.", image: img("gallery-ceremony"), alt: "Graduation ceremony on the parade ground" },
    { id: "plantation-drive", title: "Community Plantation Drive", date: "2026-08-22", time: "8:30 am", category: "Community", location: "Nearby school", summary: "Trainees and schoolchildren planted saplings together.", description: "Sample past event. A morning of community service with a neighbouring school.", image: img("gallery-community"), alt: "Trainees planting saplings with schoolchildren" },
  ],
  notices: [
    { id: "admission-enquiries-open", title: "Admission enquiries open for the next intake", date: "2026-12-20", category: "Admissions", summary: "Prospective applicants may submit an enquiry online or at the campus office.", body: "Sample notice. Admission enquiries for the next intake are now being accepted. Use the enquiry form on the Admissions page or visit the campus office during working hours." },
    { id: "library-hours", title: "Extended library hours during assessments", date: "2026-12-12", category: "Academic", summary: "The library will remain open until 9:00 pm on weekdays.", body: "Sample notice. To support trainees during assessment weeks, the library reading hall will remain open until 9:00 pm from Monday to Friday." },
    { id: "sports-meet-registration", title: "Registration for Annual Sports Meet", date: "2026-12-05", category: "Sports", summary: "House captains to submit team lists to the PT office.", body: "Sample notice. House captains are requested to submit final team lists for the Annual Sports Meet to the Physical Training office." },
    { id: "guest-lecture-series", title: "New guest lecture series announced", date: "2026-11-28", category: "News", summary: "Monthly talks on leadership and community engagement.", body: "Sample news. The academy will host a monthly guest lecture series covering leadership, communication and community engagement." },
    { id: "campus-maintenance", title: "Scheduled maintenance of the fitness centre", date: "2026-11-15", category: "General", summary: "The fitness centre will be closed for two days.", body: "Sample notice. The fitness centre will be closed for scheduled equipment maintenance. Outdoor training will continue as usual." },
  ],
  galleryCategories: [
    { id: "gc1", name: "Campus" },
    { id: "gc2", name: "Training" },
    { id: "gc3", name: "Events" },
    { id: "gc4", name: "Community" },
  ],
  gallery: [
    { id: "g1", image: img("gallery-ceremony"), caption: "Graduation ceremony", alt: "Trainees standing at attention during a graduation ceremony", category: "Events" },
    { id: "g2", image: img("gallery-obstacle"), caption: "Obstacle course training", alt: "Trainee climbing a rope net on an obstacle course", category: "Training" },
    { id: "g3", image: img("gallery-community"), caption: "Community plantation drive", alt: "Trainees planting saplings with schoolchildren", category: "Community" },
    { id: "g4", image: img("gallery-computer-lab"), caption: "Computer lab session", alt: "Trainees working at computers in a lab", category: "Campus" },
    { id: "g5", image: img("gallery-drill"), caption: "Morning physical training", alt: "Trainees stretching in lines at sunrise", category: "Training" },
    { id: "g6", image: img("gallery-sports"), caption: "Annual sports day", alt: "Volleyball match on an outdoor court", category: "Events" },
    { id: "g7", image: img("gallery-seminar"), caption: "Guest lecture", alt: "Speaker addressing trainees in a seminar hall", category: "Events" },
    { id: "g8", image: img("gallery-fitness-center"), caption: "Fitness centre", alt: "Trainees exercising with weights and rowing machines", category: "Campus" },
  ],
  milestones: [
    { id: "m1", year: "Year 1", title: "Academy founded", text: "Sample milestone: first classroom block and training ground opened." },
    { id: "m2", year: "Year 5", title: "Library and auditorium added", text: "Sample milestone: campus expanded with new learning spaces." },
    { id: "m3", year: "Year 10", title: "Curriculum renewed", text: "Sample milestone: communication and community service modules introduced." },
    { id: "m4", year: "Today", title: "A growing community", text: "Sample milestone: continuing investment in teaching and facilities." },
  ],
  stats: [
    { id: "st1", value: "25+", label: "Acres of campus (demo figure)" },
    { id: "st2", value: "40+", label: "Faculty & instructors (demo figure)" },
    { id: "st3", value: "12", label: "Courses & modules (demo figure)" },
    { id: "st4", value: "100%", label: "Residential training (demo figure)" },
  ],
  enquiries: [
    { id: "e1", type: "Admission", name: "Sample Applicant", email: "applicant@example.com", phone: "", subject: "Foundation Training Course", message: "Sample enquiry: please share the eligibility criteria and intake dates.", status: "New", date: "2026-12-22" },
    { id: "e2", type: "Contact", name: "Sample Visitor", email: "visitor@example.com", phone: "", subject: "Campus visit", message: "Sample enquiry: may we arrange a campus visit for a school group?", status: "Contacted", date: "2026-12-18" },
  ],
};
