/* ==========================================================================
   IRONCORE FITNESS — Content data
   Edit this file to change programs, trainers, plans, gallery & reviews.
   All names, reviews and contact details are fictional demo content.
   ========================================================================== */

/** Build an optimised Unsplash URL */
const img = (id, w = 900, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const FALLBACK_IMG = img("1540497077202-7c8a3999166f", 900);

const PROGRAMS = [
  {
    title: "Strength Training",
    icon: "dumbbell",
    image: "1581009146145-b5ef050c2e1e",
    desc: "Periodised barbell programming built on the big lifts. Get measurably stronger with tested progressions and technique coaching.",
    level: "All levels",
    duration: "60 min",
  },
  {
    title: "Personal Training",
    icon: "user-check",
    image: "1571019613454-1cb2f99b2d8b",
    desc: "One-to-one sessions with a dedicated coach, a fully custom plan and weekly check-ins on training, nutrition and recovery.",
    level: "Tailored",
    duration: "45–60 min",
  },
  {
    title: "Cardio & Endurance",
    icon: "heart-pulse",
    image: "1576678927484-cc907957088c",
    desc: "Zone-based conditioning on rowers, bikes and sleds to build an engine that lasts.",
    level: "Beginner+",
    duration: "45 min",
  },
  {
    title: "Cross Training",
    icon: "flame",
    image: "1599058917212-d750089bc07e",
    desc: "High-intensity mixed-modal workouts combining lifting, gymnastics and metabolic conditioning.",
    level: "Intermediate",
    duration: "60 min",
  },
  {
    title: "Functional Fitness",
    icon: "activity",
    image: "1574680096145-d05b474e2155",
    desc: "Move better in real life. Kettlebells, carries and mobility work that build resilient, pain-free strength.",
    level: "All levels",
    duration: "50 min",
  },
  {
    title: "Group Classes",
    icon: "users",
    image: "1518611012118-696072aa579a",
    desc: "40+ coached classes every week — from HIIT and boxing to yoga and mobility. Big energy, small groups, expert cues.",
    level: "All levels",
    duration: "40+ weekly",
  },
];

const TRAINERS = [
  { name: "Marcus Reid", role: "Head Strength Coach", exp: "12 yrs", image: "1567013127542-490d757e51fc" },
  { name: "Elena Vargas", role: "Performance & Mobility", exp: "9 yrs", image: "1594381898411-846e7d193883" },
  { name: "Daniel Okafor", role: "Conditioning Specialist", exp: "10 yrs", image: "1583454110551-21f2fa2afe61" },
  { name: "Sofia Laurent", role: "Boxing & HIIT Coach", exp: "7 yrs", image: "1548690312-e3b507d8c110" },
];

const PLANS = [
  {
    name: "BASIC",
    tagline: "Everything you need to start strong.",
    monthly: 39,
    features: [
      ["Full gym floor access", true],
      ["Locker room & showers", true],
      ["Free fitness assessment", true],
      ["Group classes", false],
      ["Personal training sessions", false],
      ["Recovery zone access", false],
    ],
  },
  {
    name: "PRO",
    tagline: "Our most complete training experience.",
    monthly: 69,
    featured: true,
    features: [
      ["24/7 gym floor access", true],
      ["Unlimited group classes", true],
      ["2 personal training sessions / mo", true],
      ["Custom training program", true],
      ["Recovery zone access", true],
      ["Nutrition coaching", false],
    ],
  },
  {
    name: "ELITE",
    tagline: "Full coaching. Zero compromise.",
    monthly: 119,
    features: [
      ["All PRO benefits", true],
      ["8 personal training sessions / mo", true],
      ["1:1 nutrition coaching", true],
      ["Monthly body composition scan", true],
      ["Priority class booking", true],
      ["2 guest passes / mo", true],
    ],
  },
];

const GALLERY = [
  { title: "Main training floor", image: "1540497077202-7c8a3999166f" },
  { title: "Dumbbell zone", image: "1593079831268-3381b0db4a77" },
  { title: "Platform area", image: "1605296867304-46d5465a13f1" },
  { title: "Running track", image: "1526506118085-60ce8714f8c5" },
  { title: "Functional zone", image: "1541534741688-6078c6bfb5c5" },
  { title: "Conditioning", image: "1549060279-7e168fcee0c2" },
];

const TESTIMONIALS = [
  {
    name: "Jordan Blake",
    since: "Member since 2022",
    result: "+60 kg on deadlift",
    text: "I've trained in a lot of gyms. IRONCORE is the first place where the programming actually made me stronger every single month. The coaches know their stuff.",
  },
  {
    name: "Priya Shah",
    since: "Member since 2023",
    result: "-14 kg in 6 months",
    text: "The PRO plan changed everything for me. My coach built a plan around my schedule and checked in every week. The community keeps me showing up.",
  },
  {
    name: "Thomas Müller",
    since: "Member since 2021",
    result: "First marathon finished",
    text: "The endurance program got me from barely running 5K to crossing a marathon finish line. Smart, structured and genuinely fun.",
  },
  {
    name: "Aisha Johnson",
    since: "Member since 2024",
    result: "Pain-free training",
    text: "After a back injury I was scared to lift. The functional fitness team rebuilt my confidence step by step. Best investment I've made in myself.",
  },
  {
    name: "Leo Martins",
    since: "Member since 2020",
    result: "Competed in 1st meet",
    text: "World-class equipment, spotless facility and coaches who care. I did my first powerlifting meet with the IRONCORE team in my corner.",
  },
];

/* Inline brand icons (Lucide no longer ships brand logos) */
const SOCIAL_ICONS = {
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/></svg>',
  facebook:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.4V2.1L14.3 2C10.9 2 10 4.4 10 6.5v2H7.5v3.8H10V22h4v-9.7h3l.5-3.8H14z"/></svg>',
  x:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.7-5.9 6.7H1.4l7.7-8.8L1 2.5h6.8l4.7 6.1 5.3-6.1zm-1.2 17h1.8L6.6 4.4H4.6l12 15.1z"/></svg>',
  youtube:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z"/></svg>',
};
