/**
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to make the site yours.
 *  Name, links, projects, achievements, skills, door signs and
 *  About-room text all come from here.
 *  Images live in /public/textures — see PERSONALIZE.md.
 * ============================================================
 */

// ---------- You ----------
export const PROFILE = {
    firstName: 'KAVYA',
    displayName: 'KAVYA KURMALA',
    fullName: 'Kavya Kurmala',
    role: 'Software Developer',
    tagline: ['<', 'software', 'developer', '/>'],
    roleTag: '(6-month internship at Zoho)',
    motto: ['"Turning programming skills', 'into practical software"'],
    location: 'Chirala, Andhra Pradesh, India',
    summary:
        'Computer Science and Engineering graduate (CGPA 9.03) with a strong foundation in Java, Python, OOP and data structures, who completed a 6-month internship as an IT Trainee at Zoho.',
};

// ---------- Links ----------
export const LINKS = {
    email: 'kurmalakavya123@gmail.com',
    github: '',
    linkedin: 'https://linkedin.com/in/kavya-kurmala',
    leetcode: 'https://leetcode.com/u/Kavya_Kurmala',
    codechef: '',
    gfg: '',
    hackerrank: '',
};

// ---------- Corridor doors, map menu and page titles ----------
// The room ids (gallery / studio / about / contact) are fixed; only the text changes.
export const ROOM_NAMES = {
    gallery: { sign: 'PROJECTS', menu: 'Projects', subtitle: 'Explore my projects' },
    studio: { sign: 'ACHIEVEMENTS', menu: 'Achievements', subtitle: 'Certifications, work & projects' },
    about: { sign: 'ABOUT', menu: 'About' },
    contact: { sign: 'CONTACT', menu: 'Contact' },
};

// ---------- Projects room (cards on the clothesline) ----------
const g = (name) => `/textures/gallery/${name}.webp`;

export const PROJECTS = [
    {
        id: 'pothole', title: 'POTHOLE AI',
        front: g('potholeprzod'), painted: g('potholeprzod_painted'), url: 'https://ijerst.org/index.php/ijerst/article/view/3375',
        description: 'An AI-driven computer vision system that detects road potholes in real-time video streams and image frames using CNN-based deep learning models, with modular Python pipelines for frame extraction and inference across diverse road and lighting conditions.',
        techStack: [g('pythonlogo'), g('cnnlogo'), g('dllogo'), g('cvlogo')],
    },
    {
        id: 'babymonitor', title: 'BABY MONITOR',
        front: g('babymonitorprzod'), painted: g('babymonitorprzod_painted'), url: '',
        description: 'Published research on an IoT-based real-time baby monitoring system using ESP32, DHT22 and MPU6050 sensors. It monitors temperature, humidity and movement, automates the cradle and sends real-time alerts through Blynk Cloud.',
        techStack: [g('esp32logo'), g('dhtlogo'), g('mpulogo'), g('blynklogo')],
    },
    {
        id: 'farmsetu', title: 'FARMSETU',
        front: g('farmsetuprzod'), painted: g('farmsetuprzod_painted'), url: '',
        description: 'A direct farmer-to-buyer marketplace web app built with two teammates, using an HTML, CSS and JavaScript frontend, a Java Spring Boot backend and a MySQL database.',
        techStack: [g('javalogo'), g('springlogo'), g('mysqllogo'), g('jslogo')],
    },
    {
        id: 'smartbus', title: 'SMARTBUS',
        front: g('smartbusprzod'), painted: g('smartbusprzod_painted'), url: 'https://smartbus-dsnd.onrender.com',
        description: 'A live bus-tracking app in the style of Where is my train: search any two places, see buses on that route with live position and ETA, and set a destination alarm. It has passenger, driver and admin pages, a Node.js server with live updates, Leaflet and OpenStreetMap maps, hosting on Render and an Android app built with Capacitor.',
        techStack: [g('nodelogo2'), g('leafletlogo'), g('capacitorlogo'), g('renderlogo')],
    },
];

// Every logo used above must be listed here (file names in /public/textures/gallery, without .webp)
export const TECH_LOGOS = [
    'pythonlogo', 'cnnlogo', 'dllogo', 'cvlogo', 'esp32logo', 'dhtlogo', 'mpulogo', 'blynklogo', 'javalogo', 'springlogo', 'mysqllogo', 'jslogo', 'nodelogo2', 'leafletlogo', 'capacitorlogo', 'renderlogo',
];

// ---------- About room ----------
const a = (name) => `/textures/about/${name}.webp`;

export const ABOUT_SECTIONS = {
    intro: { title: PROFILE.firstName, subtitle: '< software developer />' },
    awards: { title: 'ACHIEVEMENTS', subtitle: '3 certifications • 2 published papers', heading: 'HIGHLIGHTS' },
    journey: { title: 'JOURNEY', subtitle: 'B.Tech CSE to Zoho', heading: 'JOURNEY' },
    skills: { title: 'SKILLS', subtitle: 'Java • Python • Spring Boot • React • SQL', heading: 'SKILLS' },
};

// Three floating award cards. cardLabel = big word on the card, items = what opens on click.
export const AWARDS = {
    certs: {
        id: 'award-certs', cardLabel: 'CERTS', layout: 'certificate_grid', title: 'Certifications',
        items: [
            { label: 'TCS-NQT Examination', date: 'Scored 82%', image: a('a4_cert0') },
            { label: 'Introduction to Internet of Things', date: 'NPTEL · Silver', image: a('a4_cert1') },
            { label: 'Generative AI Professional', date: 'Oracle Cloud Infrastructure 2025', image: a('a4_cert2') },
        ].map((i) => ({ ...i, url: LINKS.linkedin })),
        platformConfig: { label: 'CERTIFIED', color: '#1a1a1a', icon: '🎓' },
    },
    wins: {
        id: 'award-wins', cardLabel: 'PAPERS', layout: 'certificate_grid', title: 'Publications',
        items: [
            { label: 'Real-Time Pothole Detection in Video Streams Using AI-Driven Deep Learning Techniques', date: 'IJERST', image: a('a4_paper1'), url: 'https://ijerst.org/index.php/ijerst/article/view/3375' },
            { label: 'IoT Baby Monitoring System', date: 'Int. Journal of HRM and Organizational Behavior', image: a('a4_paper0'), url: '' },
        ],
        platformConfig: { label: 'PUBLISHED', color: '#1a1a1a', icon: '📄' },
    },
    code: {
        id: 'award-code', cardLabel: 'MARKS', layout: 'certificate_grid', title: 'Academics',
        items: [
            { label: 'B.Tech CSE', date: 'CGPA 9.03 / 10', image: a('a4_score0'), url: '' },
            { label: 'Intermediate MPC', date: '961 / 1000', image: a('a4_score1'), url: '' },
            { label: 'SSC', date: '600 / 600', image: a('a4_score2'), url: '' },
        ],
        platformConfig: { label: 'ACADEMICS', color: '#1a1a1a', icon: '📘' },
    },
};

// Two floating islands. The big 3D letters are part of the island images (uowyspa / freelancewyspa).
export const JOURNEY = {
    subtitle: 'B.Tech CSE · CGPA 9.03 · 6-month Zoho internship',
    leftIsland: { texture: a('uowyspa'), plaque: '2022-2026' },
    rightIsland: { texture: a('freelancewyspa'), plaque: 'DONE' },
};

export const SKILLS_SUBTITLE = 'Java • Python • Spring Boot • React • SQL';

// Skill balloons (size must be 'large', 'medium' or 'small' to match the balloon image shape)
export const SKILL_BALLOONS = [
    // Large
    { texture: a('reactduzybalon'), paintedTexture: a('reactduzybalon_painted'), label: 'React', size: 'large', x: -2.5, y: 2, z: 0.3, phase: 0 },
    { texture: a('nodeduzybalon'), paintedTexture: a('nodeduzybalon_painted'), label: 'Node.js', size: 'large', x: 2.5, y: 2.5, z: 0.2, phase: 1.5 },
    { texture: a('pythonduzybalon'), paintedTexture: a('pythonduzybalon_painted'), label: 'Python', size: 'large', x: 0, y: 3, z: 0.5, phase: 3 },
    // Medium
    { texture: a('JSSREDNIBALON'), paintedTexture: a('JSSREDNIBALON_painted'), label: 'JavaScript', size: 'medium', x: -4, y: 1, z: -0.3, phase: 0.8 },
    { texture: a('csssrednibalon'), paintedTexture: a('csssrednibalon_painted'), label: 'CSS', size: 'medium', x: 4, y: 1.5, z: -0.2, phase: 2.2 },
    { texture: a('javasrednibalon'), paintedTexture: a('javasrednibalon_painted'), label: 'Java', size: 'medium', x: 0, y: 0.5, z: -0.4, phase: 4 },
    // Small
    { texture: a('htmlmalybalon'), paintedTexture: a('htmlmalybalon_painted'), label: 'HTML', size: 'small', x: -5.5, y: 2.5, z: -0.8, phase: 1.2 },
    { texture: a('springmalybalon'), paintedTexture: a('springmalybalon_painted'), label: 'Spring Boot', size: 'small', x: 5.5, y: 3, z: -0.7, phase: 2.8 },
    { texture: a('dsamalybalon'), paintedTexture: a('dsamalybalon_painted'), label: 'DSA', size: 'small', x: -3, y: 4.5, z: -0.5, phase: 3.5 },
    { texture: a('sqlmalybalon'), paintedTexture: a('sqlmalybalon_painted'), label: 'SQL', size: 'small', x: 3.5, y: 4, z: -0.6, phase: 4.5 },
];

// ---------- Contact room barrels (up to 4; empty URLs are hidden) ----------
export const CONTACT_BARRELS = [
    { label: 'LINKEDIN', url: LINKS.linkedin },
    { label: 'GITHUB', url: LINKS.github },
    { label: 'LEETCODE', url: LINKS.leetcode },
    { label: 'CODECHEF', url: LINKS.codechef },
].filter((b) => b.url);
