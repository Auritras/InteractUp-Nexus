// Content for each tab, taken from the current interactup.in.
import { LINKS } from './data'

const A = 'https://www.interactup.in/assets'

export const LOGO = `${A}/images/logo.png`
export const BADGE = `${A}/images/badge.png`

export const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'immersion', label: 'Immersion' },
  { id: 'booth', label: 'Speak Booth' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'streak', label: 'Streak Arena' },
  { id: 'circles', label: 'Circle Matches' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'committee', label: 'Core Committee' },
  { id: 'startup', label: 'Startup Launch' },
  { id: 'nutrients', label: 'Mind Nutrients' },
  { id: 'impact', label: 'Impact & Brand' },
]

export const PILLARS = [
  ['Supportive peer network', 'No card-swapping ego. Students, MBAs, CAs and creatives meet as genuine peers.'],
  ['Fearless impromptu speaking', 'Weekly certified fluency batches to get past stage anxiety and speaking fear.'],
  ['Wellness and real friendships', 'Curated wellness circles where strangers become close friends.'],
]

export const GALLERY_FILTERS = ['All', 'Leader talks', 'Debates & battles', 'Reels & clips', 'Workshops & meetups']

export const GALLERY = [
  { cat: 'Reels & clips', title: 'Mock press: Samay Raina simulation', body: 'A mock press session on confident humour, body language and spontaneous speech.' },
  { cat: 'Reels & clips', title: 'Mock press: Rahul Gandhi simulation', body: 'Students roleplay a press conference under hard cross-examination.' },
  { cat: 'Reels & clips', title: 'JAM 2.0 speaking clash', body: 'A recap of 60-second impromptu games where students beat stage anxiety.' },
  { cat: 'Reels & clips', title: 'JAM 2.0 speaking clash, part 2', body: 'Fast Just-A-Minute rounds showing quick progress and stage presence.' },
  { cat: 'Leader talks', title: 'Inspire talk: Agam Agarwal', body: 'Tech lead Agam Agarwal on scaling operations and engineering careers.', img: `${A}/gallery/inspire_agam.png` },
  { cat: 'Leader talks', title: 'Inspire talk: Rajeev Tiwari', body: 'VP-level insights on leading teams and driving execution.', img: `${A}/gallery/inspire_rajeev.png` },
  { cat: 'Leader talks', title: 'Leader talk: CA & CFA', body: 'A masterclass for CA and CFA aspirants on corporate casework.', img: `${A}/gallery/cfa_talk.png` },
  { cat: 'Leader talks', title: 'Leader talk: HR Lead, Volvo India', body: 'Recruitment psychology, CV reviews and workplace communication.', img: `${A}/gallery/volvo_talk.png` },
  { cat: 'Leader talks', title: 'Leader talk: VP, Paytm', body: 'Tech operations, scaling consumer products and starting up young.', img: `${A}/gallery/paytm_talk.png` },
  { cat: 'Leader talks', title: 'Leader talk: Darpan Vashishtha', body: 'Career blueprints, beating imposter syndrome and personal branding.', img: `${A}/gallery/darpan_talk.png` },
  { cat: 'Leader talks', title: 'Leader talk: VP, Bain & Company', body: 'Case interview frameworks from a top-tier consulting leader.', img: `${A}/gallery/bain_talk.png` },
  { cat: 'Debates & battles', title: 'Intense speaking battle', body: 'An impromptu debating tournament built to take the fear out of speaking.', img: `${A}/gallery/speaking_battle_intense.png` },
  { cat: 'Debates & battles', title: 'Weekly speaking battle', body: "Weekend showcases practising impromptu debate with Mrs. Shweta Shukla's coaching.", img: `${A}/gallery/speaking_battle.png` },
  { cat: 'Debates & battles', title: "The Orator's Arena tournament", body: 'Public speaking battles with surprise topics and peer-scored feedback.', img: `${A}/gallery/orators_arena.png` },
  { cat: 'Debates & battles', title: 'Turncoat debate challenge', body: 'Argue both sides of a motion to build mental agility.', img: `${A}/gallery/turncoat.png` },
  { cat: 'Workshops & meetups', title: 'Hustle & market masterclass', body: 'Marketing strategy, brand cases and startup ideation.', img: `${A}/gallery/hustle_market.png` },
  { cat: 'Workshops & meetups', title: 'CV review & mock interviews', body: 'One-on-one resume feedback and interview practice.', img: `${A}/gallery/cv_review.png` },
  { cat: 'Workshops & meetups', title: 'Professional meetup, Bangalore', body: 'An offline mixer bringing CA, MBA and tech professionals together.', img: `${A}/gallery/meetup_bangalore.png` },
  { cat: 'Workshops & meetups', title: 'Startup to scaleup: Satya Mehta', body: 'Founding checklists, MVPs and pitch frameworks for early builders.', img: `${A}/gallery/startup_scaleup.png` },
]

const C = `${A}/images/committee`
export const COMMITTEE = [
  { name: 'Megha', role: 'President', traits: ['Energetic', 'People-oriented', 'Cultivated mind'], img: `${C}/megha.png` },
  { name: 'Farahan', role: 'Core member', traits: ['Curious initiator', 'Vocal visionary'], img: `${C}/farahan.png` },
  { name: 'Nishita', role: 'Core member', traits: ['Driven dreamer', 'Articulate organiser'], img: `${C}/nishita.png` },
  { name: 'Indhuja', role: 'Core member', traits: ['Dynamic explorer', 'Tech catalyst'], img: `${C}/indhuja.png` },
  { name: 'Deven', role: 'Core member', traits: ['Resourceful strategist', 'Inspiring collaborator'], img: `${C}/deven.png` },
  { name: 'Sai', role: 'Core member', traits: ['Meticulous planner', 'Operational anchor'], img: `${C}/sai.png` },
  { name: 'Ananya', role: 'Core member', traits: ['Eloquent communicator', 'Community builder'], img: `${C}/ananya.png` },
  { name: 'Somyaditya', role: 'Core member', traits: ['Proactive networker', 'Growth catalyst'], img: `${C}/somyaditya.png` },
  { name: 'Vedika', role: 'Core member', traits: ['Empathetic mentor', 'Creative thinker'], img: `${C}/vedika.png` },
  { name: 'Ankur', role: 'Core member', traits: ['Dedicated student leader', 'Empowering peers'] },
  { name: 'Nayna', role: 'Core member', traits: [], img: `${C}/nayna.png` },
  { name: 'Nikhil', role: 'Core member', traits: [], img: `${C}/nikhil.png` },
  { name: 'Tauheed', role: 'Core member', traits: [] },
  { name: 'Dhruv', role: 'Core member', traits: [] },
]

export const COMMITTEE_BENEFITS = [
  ['Official offer letter', 'An appointment letter on InteractUp stationery certifying your tenure and role.', 'When you join'],
  ['Certificate of tenure completion', 'A formal certificate with a verification code, awarded when your tenure ends.', 'End of tenure'],
  ['Letter of recommendation', "A personal reference for university admissions, grants and leadership roles, written from your performance and signed by the founders and board.", "Founder's office"],
  ['Executive Alum Guild', 'Lifetime access to the closed alumni directory and all future alum initiatives.', 'For life'],
  ['20-year board profit endowment', 'Annual distributions for 20 years after your tenure from the Special Board Fund, based on your points, role, contribution and conduct.', '20 years'],
  ['Community Fund', "Money raised into the Community Fund through the year is shared at the end of tenure in the ratio of each member's contribution.", 'Every year'],
  ['More privileges', 'Further benefits unlock as the community reaches new milestones.', 'As milestones are hit'],
]

export const ANNOUNCEMENTS = [
  {
    tag: 'Slots open',
    date: 'May 2026',
    title: "Mrs. Shukla's fluency chapters: Monday and Wednesday slots open",
    body: 'Mrs. Shweta Shukla has opened 2 remaining places in the intensive impromptu speaking batches. Batches are capped at 4 people so everyone gets real feedback.',
    cta: 'Book a slot',
    link: LINKS.fluency,
  },
  {
    tag: 'Community',
    date: 'May 2026',
    title: 'Connect Circle: Bangalore city chapter meetup',
    body: 'An offline Bangalore mixer for CA, MBA and tech professionals next weekend. Swap referrals without the ego, get CV feedback and meet people in person.',
    cta: 'Request an invite',
    link: LINKS.community,
  },
  {
    tag: 'Milestone',
    date: 'May 2026',
    title: 'InteractUp crosses 5,000 members',
    body: 'Our community has reached 5,000 active members. Together we have worked through 400+ business case outlines and helped 300+ students get past stage anxiety.',
  },
]

export const STREAK_LEVELS = [
  { id: 'newcomer', name: 'Newcomer', tier: 'none' },
  { id: 'b2', name: 'Bronze 2', tier: 'bronze' },
  { id: 'b1', name: 'Bronze 1', tier: 'bronze' },
  { id: 's2', name: 'Silver 2', tier: 'silver' },
  { id: 's1', name: 'Silver 1', tier: 'silver' },
  { id: 'g2', name: 'Gold 2', tier: 'gold' },
  { id: 'g1', name: 'Gold 1', tier: 'gold' },
]

export const STREAK_RULES = [
  ['A loss only pauses you', 'Losing never resets your rank. Your level is saved.'],
  ['Pick up where you left off', 'Your next win continues from exactly where your streak paused.'],
  ['Verified for LinkedIn', 'Every certificate carries a verification ID you can add to your CV and job applications.'],
]

export const ACCOMPLISHMENTS = [
  'Completed a weekly fluency debate session',
  'Unlocked a verified streak certificate',
  'Solved a corporate case study challenge',
  'Shared a wellness milestone in Connect Circle',
  'Pitched a co-created startup idea',
]

export const STARTUP = {
  intro: 'Turn ideas into real execution. Co-create early-stage products with peers and keep each other accountable every week.',
  checkin: 'The weekly peer check-in is for early feedback, clearing launch roadblocks and building minimum viable products. No transactional networking, just peers who take ownership.',
  pillars: [
    ['MVP testing', 'Launch a simple, working version of your idea to the community and get honest feedback.'],
    ['Co-founder matching', 'Meet CA, MBA and tech minds who bring the skills your team is missing.'],
    ['Venture pitching', 'Share your outline and pitch in safe weekend showcases.'],
  ],
  portal: 'Send in your startup outline and the skills you are looking for. We match you with builders whose strengths fit.',
}

export const NUTRIENTS = {
  intro: 'A weekly peer-learning circle where members take turns teaching a hard topic to each other.',
  how: 'Every week, groups of 6–7 members each pick a complex topic, such as operations, case frameworks, startup models or valuation. They study it on their own, then teach it to the group in 10 minutes.',
  steps: [
    ['Pick', 'Choose a hard topic for the week.'],
    ['Study', 'Learn it on your own.'],
    ['Teach', 'Explain it to your group in 10 minutes.'],
    ['Learn', 'Pick up six other topics from your peers.'],
  ],
  benefits: [
    'Sharpens how quickly you structure your thinking against a timer.',
    'You learn faster by teaching others what you learned.',
    'Builds a professional network without the jealousy.',
  ],
  invite: 'Groups are invite-only to keep the sessions high quality. Apply to the weekend showcase to earn your invitation.',
}

export const IMMERSION = {
  facts: [
    ['Duration', '2–7 days, flexible'],
    ['Cohort size', '20+ students'],
    ['Location', 'New Delhi'],
    ['Starting from', '₹3,000 / student / day'],
  ],
  cycle: [
    ['Applied simulation', 'Students work through ambiguous briefs, live markets and limited resources.'],
    ['Facilitated debrief', 'External trainers unpack decisions, biases and team dynamics after each round.'],
    ['360° observation', 'Leadership, composure and analytical clarity are tracked continuously, beyond grades.'],
    ['Faculty insights', 'Partner institutions receive a written summary of the cohort’s strengths and growth areas.'],
  ],
  competencies: ['Leadership & decision-making', 'Teamwork & collaboration', 'Critical thinking & logic', 'Communication & negotiation', 'Creativity & innovation', 'Adaptability & composure', 'Entrepreneurial initiative', 'Analytical & data reasoning', 'Digital & technical fluency', 'Ethical judgement', 'Executive stage presence', 'Crisis & resource management'],
  workshops: [
    ['Personality & leadership workshops', 'Expert-led sessions with external trainers on self-awareness and executive presence.'],
    ['AdMack', 'Turn an unexpected product brief into a persuasive advertising campaign.'],
    ['Business pitch', 'Turn a raw concept into a structured, defensible pitch against the clock.'],
    ['Spotlight Arena & Creative Showdown', 'Spontaneous public speaking on stage plus unconventional team challenges.'],
  ],
  assessment: ['Leadership & ownership', 'Confidence & expression', 'Initiative & risk-taking', 'Emotional intelligence', 'Negotiation & tact', 'Pressure decisions', 'Team accountability', 'Final standings & awards'],
  market: {
    body: 'Teams receive a starting seed amount and must multiply its value through real tasks in a live Delhi market, using unit economics, customer discovery, problem-solving and live negotiation.',
    skills: ['Spotting opportunities', 'Pricing & margins', 'Live negotiation', 'Resource optimisation', 'Customer discovery', 'Pitch analytics'],
  },
  games: [
    ['The Sealed Brief', 'Information-based strategy'],
    ['Blind Commander', 'Communication & coordination'],
    ['Survival Simulation', 'Resource management'],
    ['Build Under Pressure', 'Creative & technical execution'],
    ['The Great Negotiation', 'Strategic decision-making'],
    ['The Final Code', 'Observation & logic'],
    ['The Market Pulse', 'Quantitative & pricing'],
    ['Digital & Tech Sprint', 'Applied technical thinking'],
    ['Crisis Room Simulation', 'Crisis leadership'],
    ['Boardroom Ethics Dilemma', 'Ethical judgement'],
  ],
  landmarks: ['India Gate', 'Qutub Minar', "Humayun's Tomb", 'Lotus Temple', 'Red Fort', 'Connaught Place', 'Janpath Market', 'Pradhanmantri Sangrahalaya', 'National Museum', 'Dilli Haat', 'Lodhi Garden', 'Purana Qila & Rajghat'],
  days: [
    {
      label: 'Day 1',
      title: 'Arrival, workshops and market kickoff',
      items: ['Early-morning arrival in New Delhi and check-in', 'Orientation, icebreakers and team-building challenges', 'Expert-led workshop and personality activities', 'Strategy competitions and the start of the Real Delhi Market Challenge', 'Evening live music with a jamming session'],
    },
    {
      label: 'Day 2',
      title: 'Market mastery, mind games and grand finale',
      items: ['Market challenge execution and team competitions', 'Mind games, technical sprints and decision-making arenas', 'Guided sightseeing across key Delhi landmarks', 'Open-stage student talent showcase', 'Grand finale and awards'],
    },
    {
      label: 'Day 3',
      title: 'Morning check-out (2-day cohorts)',
      items: ['Check-out by 11:00 AM', 'Group departure with a faculty debrief and post-immersion pathways'],
    },
    {
      label: 'Days 3–7+',
      title: 'Extended immersion',
      items: ['Industry visits', 'Technical sprints', 'Deeper Delhi and NCR circuits'],
    },
  ],
  coverage: ['Student accommodation', 'Meals throughout', 'Immersion and market challenges', 'Expert workshops and facilitators', 'Behavioural tracking and InteractUp Credits', 'Mind games and technical sprints', 'Guided Delhi sightseeing', 'On-ground coordination and materials'],
  outcomes: ['Stronger confidence and public communication', 'Practical teamwork and leadership', 'Sharper analytical decisions', 'Adaptability in unfamiliar settings', 'Entrepreneurial and quantitative thinking', 'Clear awareness of personal strengths', 'Cross-campus and big-city exposure', 'Access to future summits and arenas'],
  proposal: 'https://api.whatsapp.com/send?phone=918383848516',
}
