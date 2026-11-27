import {
  Calculator, Compass, MonitorSmartphone, Cog, MessagesSquare,
  PlayCircle, Video, Users, BadgeCheck, Award, ClipboardCheck,
} from 'lucide-react'

export const categories = [
  { icon: Calculator, title: 'Project & Cost Management', text: 'Estimating, contracts, procurement & scheduling.' },
  { icon: Compass, title: 'Design Development Training', text: 'Architectural blueprints & schematic design.' },
  { icon: MonitorSmartphone, title: 'Software Training', text: 'BIM modeling, Navisworks & clash detection.' },
  { icon: Cog, title: 'Specialization Training', text: 'Heavy structural, MEP & seismic engineering.' },
  { icon: MessagesSquare, title: 'Language & Personality Development', text: 'Site communication & team leadership.' },
]

export const formats = [
  { icon: PlayCircle, title: 'Pre-recorded Courses', text: 'Learn at your own pace with accredited, on-demand modules from verified mentors.', to: '/courses', cta: 'Explore courses' },
  { icon: Video, title: 'Live Webinars', text: 'Join expert-led live sessions, ask questions in real time and earn CEU credits.', to: '/webinars', cta: 'See webinars' },
  { icon: Users, title: 'Physical Classes', text: 'Hands-on, instructor-led classroom sessions and jobsite workshops.', to: '/classes', cta: 'View classes' },
]

export const highlights = [
  { icon: BadgeCheck, title: 'Accredited Modules' },
  { icon: Award, title: 'Site Badges' },
  { icon: ClipboardCheck, title: 'CPD Hours' },
]

export const webinars = [
  { status: 'live', badge: 'LIVE NOW', meta: '342 Online', tag: 'Specialization Training', mins: '90 mins',
    title: 'High-Rise Structural Engineering & Seismic Deflection Masterclass',
    when: 'Today, Oct 24', time: 'Started 15m ago (10:00 AM EDT)',
    mentor: 'Marcus Vance, PE, SE', role: 'Chief Structural Technologist • Apex Structural Group', cta: 'Join Live Broadcast' },
  { status: 'upcoming', badge: 'UPCOMING', meta: '48 Seats Left', tag: 'Safety & Compliance', mins: '60 mins',
    title: 'Site Safety Audits & OSHA 2024 Regulatory Enforcement Briefing',
    when: 'Tomorrow, Oct 25', time: '2:00 PM – 3:00 PM EDT',
    mentor: 'Elena Rostova, CSP, CHST', role: 'Senior Risk Director • National Safety Council Fellow', cta: 'Register Free' },
  { status: 'soon', badge: 'IN 3 DAYS', meta: '1.5 CEU Credits', tag: 'Software Training', mins: '120 mins',
    title: 'BIM 4D Scheduling & Navisworks Clash Detection Live Workshop',
    when: 'Mon, Oct 28', time: '11:00 AM – 1:00 PM EDT',
    mentor: 'David K. Chen, AIA, LEED AP', role: 'VDC Program Lead • Autodesk Certified Instructor', cta: 'Register Free' },
]

export const classes = [
  { tags: ['In-Person Lab', 'Specialization Training'], note: 'Only 4 seats left', extra: 'PPE Required',
    title: 'Structural Steel Inspection & Rebar Tying Workshop',
    mentor: 'Marcus Vance, PE, SE', role: 'Lead Structural Field Mentor',
    venue: 'Metro Testing Facility • High-Bay Rig 3, Austin, TX', when: 'Saturday, Nov 15 • 9:00 AM – 4:00 PM CST', fee: '$249' },
  { tags: ['Field Practice', 'Design Development'], note: '6 seats remaining', extra: 'Field Boots Req.',
    title: 'Advanced Total Station & Topographic Survey Field Lab',
    mentor: 'Elena Rodriguez, RPLS', role: 'Geomatics & Site Layout Director',
    venue: 'Metro Civil Lab & Outdoor Survey Grounds • Site B', when: 'Wednesday, Nov 19 • 8:30 AM – 3:30 PM CST', fee: '$310' },
  { tags: ['Certification Prep', 'Project & Cost Management'], note: 'Open Enrollment (12 spots)', extra: '2-Day Intensive',
    title: 'Construction Quality Control & OSHA Site Safety Certification',
    mentor: 'Capt. Arthur Higgins, CSP', role: 'Senior Safety & QA Compliance Officer',
    venue: 'Central Trades Academy • Lecture Hall A, Dallas', when: 'Dec 4 – Dec 5 • 8:00 AM – 4:30 PM CST', fee: '$380' },
]

export const mentorPerks = [
  { title: 'Direct Industry Impact', text: 'Teach verified site engineers, structural designers, and project managers directly.' },
  { title: 'Flexible Service Delivery', text: 'Host specialized masterclasses, review blueprint submissions, or author modular courses.' },
  { title: 'Certified Educator Network', text: 'Earn accredited continuing-education teaching credentials & recognized faculty rank.' },
]
