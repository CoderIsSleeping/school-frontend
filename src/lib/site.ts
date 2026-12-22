export const SCHOOL = {
  name: "A Little Flower Academy",
  tagline: "Creating the future",
  address: "Jarmune road, Bagodar, Giridih (825322)",
  phone: "(+91) 8809519660",
  phoneHref: "tel:+918809519660",
  email: "alfabagodar123@gmail.com",
  website: "www.alittlefloweracdemy.com",
  map: "https://maps.app.goo.gl/5jfVwZ2qWWghkch3A",
};

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About us",
    children: [
      { label: "Vision and mission", href: "/vision" },
      { label: "Principal's desk", href: "/principal" },
    ],
  },
  { label: "Admission", href: "/admission" },
  {
    label: "Academics",
    children: [
      { label: "Syllabus", href: "/syllabus" },
      { label: "House system", href: "/housesystem" },
      { label: "Timetable", href: "/timetable" },
    ],
  },
  {
    label: "Facilities",
    children: [
      { label: "Transport", href: "/transport" },
      { label: "Sports", href: "/sports" },
      { label: "Security", href: "/security" },
      { label: "Smart class", href: "/smart" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/#contact" },
];

/** Pre-compressed photos in public/photos, saved as <name>-<width>.webp */
export const PHOTOS = {
  school: { w: 4096, h: 3072, sizes: [640, 1280, 1920] },
  circle: { w: 4096, h: 3072, sizes: [640, 1280, 1920] },
  inspiring: { w: 2448, h: 3264, sizes: [640, 1280, 1920] },
  nurturing: { w: 4096, h: 2073, sizes: [640, 1280, 1920] },
  innovative: { w: 1440, h: 729, sizes: [640, 1280] },
  empowering: { w: 4096, h: 3072, sizes: [640, 1280, 1920] },
  diyas: { w: 1280, h: 648, sizes: [640, 1280] },
  sports: { w: 3072, h: 4096, sizes: [640, 1280, 1920] },
  smart: { w: 3264, h: 2203, sizes: [640, 1280, 1920] },
  transport: { w: 1280, h: 440, sizes: [640, 1280] },
  independence: { w: 4096, h: 2764, sizes: [640, 1280, 1920] },
  dancers: { w: 3072, h: 3686, sizes: [640, 1280, 1920] },
  lantern: { w: 720, h: 1152, sizes: [640] },
  yoga: { w: 3072, h: 3686, sizes: [640, 1280, 1920] },
  shapes: { w: 1280, h: 864, sizes: [640, 1280] },
  diya: { w: 720, h: 1152, sizes: [640] },
} as const;

export type PhotoName = keyof typeof PHOTOS;

export const SLIDES: { title: string; text: string; photo: PhotoName; alt: string; focus: string }[] = [
  {
    title: "Inspiring",
    text: "Inspiring young minds to dream big and think beyond limits.",
    photo: "inspiring",
    alt: "Two young pupils bent over an illustrated workbook",
    focus: "60% 40%",
  },
  {
    title: "Nurturing",
    text: "Providing a caring environment that builds confidence and curiosity.",
    photo: "nurturing",
    alt: "Children in a circle holding out palms painted with colour",
    focus: "50% 40%",
  },
  {
    title: "Innovative",
    text: "Blending tradition with technology for a modern learning experience.",
    photo: "innovative",
    alt: "Students explaining their science models to visiting parents",
    focus: "22% 50%",
  },
  {
    title: "Empowering",
    text: "Empowering students with knowledge, values, and leadership.",
    photo: "empowering",
    alt: "A teacher leaning over a desk to help pupils with a picture chart",
    focus: "60% 40%",
  },
];

/** Shown on the home page until the live gallery has loaded. */
export const FALLBACK_PHOTOS: { photo: PhotoName; alt: string }[] = [
  { photo: "independence", alt: "Three girls dancing in white at the Independence Day programme" },
  { photo: "lantern", alt: "A pupil holding up a blue and yellow paper lantern" },
  { photo: "yoga", alt: "Rows of students sitting for yoga in the courtyard" },
  { photo: "diyas", alt: "Children holding up their coloured drawings of diyas" },
  { photo: "dancers", alt: "Four students in traditional dance costume" },
  { photo: "shapes", alt: "Young pupils holding paper shapes they cut out" },
];

export type HouseId = "bhaskara" | "archimedes" | "aryabhat" | "ramanujan";

export const HOUSES: { id: HouseId; name: string; text: string; figure: string; logo: [number, number] }[] = [
  {
    id: "bhaskara",
    name: "Bhaskara",
    text: "Inspired by the legendary Indian mathematician Bhaskara, this house fosters analytical thinking, curiosity, and intellectual discipline in all pursuits.",
    figure: "Four triangles and one small square: Bhaskara's picture proof of the Pythagoras theorem.",
    logo: [480, 369],
  },
  {
    id: "archimedes",
    name: "Archimedes",
    text: "Named after the great Greek mathematician and inventor, this house champions innovation, creativity, and scientific discovery.",
    figure: "The spiral of Archimedes. Every full turn moves the same distance outward.",
    logo: [480, 480],
  },
  {
    id: "aryabhat",
    name: "Aryabhat",
    text: "Honoring the Indian astronomer-mathematician Aryabhatta, this house promotes excellence in academics, leadership, and cultural pride.",
    figure: "Aryabhata measured half of this chord and called it jya. The word sine comes from it.",
    logo: [480, 307],
  },
  {
    id: "ramanujan",
    name: "Ramanujan",
    text: "Inspired by the brilliant mind of Srinivasa Ramanujan, this house encourages intuitive learning, perseverance, and academic brilliance.",
    figure: "Five dots can be split up in exactly seven ways. Ramanujan studied how such counts grow.",
    logo: [480, 288],
  },
];

export const PRINCIPAL_MESSAGE = [
  "Modern education is all about helping children realize their full potential, aspirations, hopes and dreams. As a parent, you want to ensure that your child receives the right knowledge to face future challenges with confidence and courage. We at LFA strive to support you in your efforts.",
  "Education is not just a process of giving knowledge for a future job but a lifelong process that creates an understanding of moral and ethical values to guide one's life and make students responsible citizens.",
  "At A Little Flower Academy Bagodar, we aim to provide quality education in academics, cultural work, sports and co-curricular activities with discipline. Teachers, parents and the school authorities must work together to create a caring, respectful, disciplined and safe environment for students.",
  "Respect for one's elders, especially teachers and parents, must be instilled in our younger generation. A student who has respect for the teacher will be more receptive to authority and learning, and in turn, will uphold the values of the school.",
];

export const CHAIRMAN_MESSAGE = [
  "Dear Students, Parents, and Members of the A.L.F.A Community,",
  "Welcome to A Little Flower Academy’s official website. As Chairman, I am honored to share our vision of providing a holistic education that nurtures academic excellence, character, and lifelong learning.",
  "At our academy, we empower students with essential skills, strong values, and a spirit of inquiry. Our dedicated educators use modern teaching methods to prepare students for future challenges while fostering creativity and critical thinking.",
  "We also emphasize co-curricular activities, sports, and service to ensure balanced growth. With modern infrastructure and integrated technology, we aim to create engaging, future-ready classrooms.",
  "This platform is your window into our school community — stay connected, informed, and involved. I thank our teachers, staff, and parents for their constant support in shaping young minds.",
  "Let us work together to inspire every student to reach their full potential and become responsible global citizens.",
  "Warm regards, Chairman",
];

export const FACILITIES = {
  transport: {
    title: "Transport",
    text: "We provide safe and reliable school transport with GPS tracking, trained drivers, and punctual service covering multiple city routes for hassle-free commutes.",
    photo: "transport" as PhotoName,
    alt: "The school's red, white and yellow vans",
    tone: "sun",
  },
  sports: {
    title: "Sports and games",
    text: "At A Little Flower Academy, we believe sports are vital for building discipline, teamwork, and resilience. Our students actively participate in various games that nurture both physical fitness and leadership qualities.",
    photo: "sports" as PhotoName,
    alt: "A boy about to shoot a basketball while classmates watch",
    tone: "leaf",
  },
  security: {
    title: "Security",
    text: "Safety is our top priority. Our campus is secured with CCTV surveillance, verified staff, visitor logs, and trained security personnel to ensure student protection.",
    photo: "school" as PhotoName,
    alt: "The school building and playground seen from the field",
    tone: "red",
  },
  smart: {
    title: "Smart class",
    text: "Our Smart Classrooms are equipped with advanced digital boards, projectors, and multimedia tools to make learning interactive, engaging, and effective for every student.",
    photo: "smart" as PhotoName,
    alt: "Students at their desks in a classroom with a projector",
    tone: "wall",
  },
};

/** `file` is null when the school has not supplied that PDF yet. */
export const TIMETABLES: { label: string; file: string | null }[] = [
  { label: "Nursery", file: "nursery" },
  { label: "UKG", file: "UKG" },
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
    label: `Class ${n}`,
    file: n === 8 ? null : `class${n}`,
  })),
];

export const SYLLABUS: { label: string; file: string | null }[] = [
  "Nursery", "UKG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9",
].map((label) => ({ label, file: null }));
