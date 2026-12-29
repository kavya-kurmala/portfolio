/**
 * Studio Content Data — screens in the monitor tower.
 *
 * Device shapes: 'tv' (wide CRT), 'monitor' (thin desktop), 'phone' (vertical).
 * TVs show projects, monitors show certifications, phones show coding profiles.
 */
import { LINKS } from '../../../../config/portfolio';

export const PLATFORM_CONFIG = {
    project: { color: '#0EA5E9', accentColor: '#0369a1', icon: '▶', label: 'Project', shape: 'tv' },
    internship: { color: '#6366F1', accentColor: '#4338ca', icon: '💼', label: 'Internship', shape: 'tv' },
    cert: { color: '#16A34A', accentColor: '#15803d', icon: '🎓', label: 'Certification', shape: 'monitor' },
    profile: { color: '#F59E0B', accentColor: '#b45309', icon: '💻', label: 'Coding Profile', shape: 'phone' },
};

const S = (name) => `/textures/studio/${name}.webp`;
const tv = (n) => ({ frontTexture: S(`tvfront_${n}`), paintedFrontTexture: S(`tvfront_${n}_painted`) });
const mon = (n) => ({ frontTexture: S(`monitorfront_cert${n}`), paintedFrontTexture: S(`monitorfront_cert${n}_painted`) });
const ph = (n) => ({ frontTexture: S(`phonefront_prof${n}`), paintedFrontTexture: S(`phonefront_prof${n}_painted`) });

const RAW_CONTENT_DATA = [
    { id: 'pr-1', platform: 'project', title: 'Real-Time Pothole Detection', date: '', ...tv('pothole'), description: 'An AI-driven computer vision system that detects road potholes in real-time video streams and image frames using CNN-based deep learning models, with modular Python pipelines for frame extraction and inference across diverse road and lighting conditions.', url: 'https://ijerst.org/index.php/ijerst/article/view/3375' },
    { id: 'pr-2', platform: 'project', title: 'IoT Baby Monitoring System', date: '2024', ...tv('babymonitor'), description: 'Published research on an IoT-based real-time baby monitoring system using ESP32, DHT22 and MPU6050 sensors. It monitors temperature, humidity and movement, automates the cradle and sends real-time alerts through Blynk Cloud.', url: '' },
    { id: 'pr-3', platform: 'project', title: 'FarmSetu Marketplace', date: '', ...tv('farmsetu'), description: 'A direct farmer-to-buyer marketplace web app built with two teammates, using an HTML, CSS and JavaScript frontend, a Java Spring Boot backend and a MySQL database.', url: '' },
    { id: 'pr-4', platform: 'project', title: 'SmartBus', date: '', ...tv('smartbus'), description: 'A live bus-tracking app in the style of Where is my train: search any two places, see buses on that route with live position and ETA, and set a destination alarm. It has passenger, driver and admin pages, a Node.js server with live updates, Leaflet and OpenStreetMap maps, hosting on Render and an Android app built with Capacitor.', url: 'https://smartbus-dsnd.onrender.com' },
    { id: 'in-1', platform: 'internship', title: 'IT Trainee Internship, Zoho', date: '6 months · Completed', ...tv('internship'),
      description: 'Completed a 6-month internship as an IT Trainee at Zoho Technologies Pvt. Ltd., developing Java and object-oriented programming knowledge and learning software development practices in a professional team.',
      url: LINKS.linkedin },
    ...[
        ['TCS-NQT Examination', 'Scored 82%.'],
        ['Introduction to Internet of Things', 'NPTEL, Silver grade.'],
        ['Generative AI Professional', 'Oracle Cloud Infrastructure 2025 Certified.'],
    ].map(([title, description], i) => ({ id: `cert-${i}`, platform: 'cert', title, description, date: i === 2 ? '2025' : '', ...mon(i), url: LINKS.linkedin })),
    { id: 'cp-0', platform: 'profile', title: 'LeetCode', description: 'My LeetCode profile: Kavya_Kurmala.', date: '', ...ph(0), url: LINKS.leetcode },
];

export const CONTENT_DATA = RAW_CONTENT_DATA;

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
