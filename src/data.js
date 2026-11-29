// All links and numbers come from the current interactup.in site.

export const LINKS = {
  community: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  partnerChat: 'https://wa.me/918383848516',
  partnerForm: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  fluency: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
}

export const STATS = [
  { value: '5,000+', label: 'students in the community' },
  { value: '45+', label: 'colleges represented' },
  { value: '120+', label: 'speaking and debate showcases' },
  { value: '14+', label: 'initiatives running' },
]

export const INITIATIVES = [
  {
    id: 'community',
    name: 'InteractUp Community',
    line: 'The main room. Weekend debates, announcements and everyone else.',
    who: 'Anyone who wants to start somewhere',
    access: 'Free',
    link: LINKS.community,
    cta: 'Join on WhatsApp',
  },
  {
    id: 'connect',
    name: 'Connect Circle',
    line: 'Curated wellness circles of 10–12 peers. Share stories, play bonding games, make real friends.',
    who: 'People looking for support and genuine friendships',
    access: 'Free',
    link: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    cta: 'Apply to a circle',
  },
  {
    id: 'fluency',
    name: 'Certified Fluency Coaching',
    line: "Shweta Shukla's weekly coaching in groups of four. Small enough that you can't hide, safe enough that you won't want to.",
    who: 'Anyone with stage fear or speaking anxiety',
    access: 'Limited seats',
    link: LINKS.fluency,
    cta: 'Book a coaching spot',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Personal Branding',
    line: 'Learn to show your work online and grow a network that helps back.',
    who: 'Students and professionals building a public profile',
    access: 'Paid, lifetime access',
    link: 'https://lnkd.in/dD9iUi76',
    cta: 'See the programme',
  },
  {
    id: 'nutrients',
    name: 'Mind Nutrients',
    line: 'An invite-only weekly network where members teach each other one hard skill at a time.',
    who: 'Learners who like to teach what they know',
    access: 'Invite only',
    link: 'https://forms.gle/HPDf9FKAobU9k91t7',
    cta: 'Request an invite',
  },
  {
    id: 'blueprint',
    name: 'Blueprint Syndicate',
    line: 'Co-create business ideas and co-lead startup projects with other builders.',
    who: 'Aspiring founders and early builders',
    access: 'Apply',
    link: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
    cta: 'Pitch your idea',
  },
  {
    id: 'theatre',
    name: 'Weirdo Theatre Collective',
    line: 'Writing, script-reading and live acting meetups. Volunteers welcome, experience optional.',
    who: 'Writers, performers and the theatre-curious',
    access: 'Free',
    link: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
    cta: 'Volunteer',
  },
  {
    id: 'mba',
    name: 'Professionals Group (MBA / CA)',
    line: 'City meetups for MBA and CA students and graduates.',
    who: 'MBA and CA students and professionals',
    access: 'Free',
    link: 'https://forms.gle/VrsZXdP883nYTSEh6',
    cta: 'Join your city group',
  },
  {
    id: 'pro',
    name: 'Professionals Group',
    line: 'Local corporate chapters, meetups and referrals for working professionals.',
    who: 'Working professionals outside MBA/CA',
    access: 'Free',
    link: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
    cta: 'Join your city group',
  },
]

export const QUIZ = [
  {
    q: 'What do you want more of right now?',
    options: [
      { label: 'Confidence when I speak', score: { fluency: 3, community: 1 } },
      { label: 'Friends who actually get me', score: { connect: 3, theatre: 1 } },
      { label: 'Something to build', score: { blueprint: 3, nutrients: 1 } },
      { label: 'A network for my career', score: { linkedin: 2, mba: 1, pro: 1 } },
      { label: 'A creative outlet', score: { theatre: 3, community: 1 } },
    ],
  },
  {
    q: 'Where do you feel most like yourself?',
    options: [
      { label: 'In a small group of people I trust', score: { connect: 2, fluency: 2 } },
      { label: 'In a big, busy room', score: { community: 2, mba: 1, pro: 1 } },
      { label: 'On stage, or close to it', score: { theatre: 2, fluency: 1 } },
      { label: 'Heads-down on a project', score: { blueprint: 2, nutrients: 2 } },
    ],
  },
  {
    q: 'Which describes you best?',
    options: [
      { label: "I'm a college student", score: { community: 1, fluency: 1, connect: 1 } },
      { label: "I'm doing an MBA or CA", score: { mba: 3 } },
      { label: "I'm working", score: { pro: 3, linkedin: 1 } },
      { label: "I'm building a startup", score: { blueprint: 3 } },
    ],
  },
  {
    q: 'How much time can you give each week?',
    options: [
      { label: 'An hour, here and there', score: { community: 2, linkedin: 1 } },
      { label: 'One fixed session', score: { fluency: 2, connect: 2, nutrients: 1 } },
      { label: 'As much as it takes', score: { blueprint: 2, theatre: 2 } },
    ],
  },
]

export const NOW_SHOWING = [
  {
    kind: 'Competition',
    title: 'Impromptu Debates & Stage Presence',
    body: 'Get a surprise topic, share your ideas in two minutes and claim a certified winner badge. Friendly room, no experience needed.',
    link: LINKS.community,
    cta: 'Register',
  },
  {
    kind: 'Live workshop',
    title: 'Connect Circle Wellness Mixer',
    body: 'Share stories, play bonding games and meet people who support your mental health and soft-skills goals.',
    link: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    cta: 'Register',
  },
  {
    kind: 'Ongoing challenge',
    title: 'Soft Skills Case Challenge',
    body: 'Solve practical business and social problems in teams of three. Good practice for leading, listening and deciding together.',
    link: LINKS.community,
    cta: 'Register',
  },
]

export const TOPICS = [
  'The best lesson you learned outside a classroom',
  'Should college attendance be optional?',
  'Describe your city to someone who has never been to India',
  'A small habit that changed your life',
  'Is being busy the same as being productive?',
  'The most underrated skill for your career',
  'If you could add one subject to every school, what would it be?',
  'Convince us to try your favourite food',
  'Social media: more connected or more alone?',
  'The moment you were proudest of yourself',
  'What would you build with ₹1 lakh and one month?',
  'Is failure a better teacher than success?',
  'The one rule you would remove from your college',
  'Describe a friend without saying their name',
  'Should everyone learn to speak in public?',
]

export const FILLERS = ['um', 'umm', 'uh', 'uhh', 'erm', 'hmm', 'like', 'basically', 'actually', 'literally', 'you know', 'i mean', 'kind of', 'sort of']

export const AUDIENCES = [
  {
    id: 'student',
    label: "I'm a student",
    note: 'Speak up, find your people, enter competitions.',
  },
  {
    id: 'college',
    label: "I'm from a college",
    note: 'Bring showcases and a chapter to your campus.',
  },
  {
    id: 'brand',
    label: 'I represent a brand',
    note: 'Reach and work with ambitious students nationwide.',
  },
]
