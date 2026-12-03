export const personalInfo = {
  name: "Jahangir Ali",
  title: "Full Stack Developer & Network Administrator",
  titles: [
    "Full Stack Developer & Network Administrator",
    "Computer Networking Analyst",
    "Network Infrastructure Engineer",
    "IoT Solutions Builder",
  ],
  location: "Remote",
  company: "Afaq Technologies",
  email: "jahangir.ali2998@gmail.com",
  phone: "+1 647-325-2998 · +92 3091566664",
  linkedin: "https://www.linkedin.com/in/jahangir-ali2998/",
  github: "https://github.com/jay2998",
  languages: "English (Fluent) · Urdu (Native)",
  summary:
    "IT and software professional with 7+ years of experience in enterprise networking, IT support, network infrastructure, and full-stack web and mobile application development.",
  headline:
    "I turn business requirements into reliable, secure, and user-focused software — from network infrastructure to React, Flutter, and Node.js applications.",
  highlights: [
    "7+ years across enterprise networking, IT support and software development",
    "Built event management, POS and e-commerce platforms for real business workflows",
    "Hands-on with routers, firewalls, VPNs, Windows Server, Active Directory and Microsoft 365",
    "Exploring generative AI, IoT smart-home prototypes and ML-based safety systems",
  ],
  focusAreas: [
    "Full-stack web development with React, Node.js and Tailwind CSS",
    "Cross-platform mobile apps with Flutter and Dart",
    "Network infrastructure, cybersecurity and enterprise IT operations",
    "Generative AI, IoT systems and computer vision applications",
  ],
};

export const stats = [
  { num: "7+",  label: "Years Experience" },
  { num: "3",   label: "Countries Worked" },
  { num: "200+", label: "Incidents Resolved" },
  { num: "14",  label: "Projects Built" },
];

export const skillGroups = [
  {
    title: "NETWORKING",
    type: "bars",
    items: [
      { name: "TCP/IP · DNS · DHCP · VLANs", pct: 95 },
      { name: "Router & Switch Configuration", pct: 90 },
      { name: "VPN · Firewall Policies", pct: 88 },
      { name: "LAN/WAN · Wireless Deployment", pct: 92 },
    ],
  },
  {
    title: "SYSTEMS & SECURITY",
    type: "bars",
    items: [
      { name: "Windows Server · Active Directory", pct: 90 },
      { name: "Microsoft 365 (Exchange, Teams)", pct: 88 },
      { name: "SIEM · Incident Response", pct: 82 },
      { name: "Patch Management · Endpoint Protection", pct: 85 },
    ],
  },
  {
    title: "FULL STACK DEVELOPMENT",
    type: "bars",
    items: [
      { name: "React · JavaScript · HTML/CSS", pct: 85 },
      { name: "Flutter · Dart (Mobile)", pct: 80 },
      { name: "Node.js · Python", pct: 78 },
      { name: "IoT Development (Arduino/Pi)", pct: 88 },
      { name: "Computer Vision · OpenCV", pct: 75 },
    ],
  },
  {
    title: "TOOLS & PLATFORMS",
    type: "tags",
    items: [
      "Wireshark", "VMware", "VirtualBox", "Git", "AnyDesk", "TeamViewer",
      "RDP", "Raspberry Pi", "Arduino", "NVIDIA Jetson",
      "Android Studio", "Flutter", "Dart", "Firebase", "Bluetooth BLE", "Traceroute", "Group Policy", "SharePoint",
      "JSX", "Tailwind CSS", "Vite", "Vercel", "shadcn/ui", "Recharts",
    ],
  },
];

export const experiences = [
  {
    date: "FEB 2024 — PRESENT",
    role: "Full Stack Developer & Network Administrator",
    company: "Afaq Technologies",
    location: "Remote",
    bullets: [
      "Architected and engineered responsive, high-performance web applications using React, Node.js, Tailwind CSS, and JavaScript/JSX.",
      "Spearheaded development of a full-stack Point-of-Sale (POS) system, focusing on an efficient frontend and user-friendly interface to streamline transactions.",
      "Designed and implemented features for a robust Event Management platform, ensuring clean code architecture and seamless cross-device responsiveness.",
      "Managed network infrastructure, including routers, switches, wireless access points, VPNs, and firewall rules to ensure secure, reliable connectivity.",
      "Conducted Wi-Fi site surveys and migrated email and file systems to Microsoft 365 and cloud platforms, enhancing efficiency and data security.",
    ],
  },
  {
    date: "DEC 2023 — FEB 2024",
    role: "Technical Sales Support Engineer",
    company: "DMG Inc",
    location: "Toronto, Ontario, Canada (Contract)",
    bullets: [
      "Supported clients with tailored IT solutions, boosting customer satisfaction by 30%.",
      "Conducted network needs assessments and recommended upgrades to optimise performance.",
      "Delivered technical demonstrations and assisted in proposals for IT infrastructure solutions.",
    ],
  },
  {
    date: "JAN 2020 — DEC 2023",
    role: "Freelance IT Projects",
    company: "Self-employed",
    location: "Remote",
    bullets: [
      "Configured routers, switches, and wireless access points for small business and residential clients.",
      "Developed custom websites and mobile applications tailored to specific business needs, including solutions for property management and construction firms.",
      "Set up secure VPN connections and firewall rules for remote access, and migrated email and file systems to Microsoft 365 and cloud platforms.",
    ],
  },
  {
    date: "MAY 2019 — OCT 2020",
    role: "Networking Maintenance & Repair Engineer (Part-Time)",
    company: "Hubble Telecom UK Limited",
    location: "London, United Kingdom · Alongside undergraduate studies",
    bullets: [
      "Diagnosed and resolved 200+ business network issues with a 95% resolution rate.",
      "Configured routers, switches, and firewalls to improve stability and security.",
      "Implemented infrastructure upgrades that increased uptime by 18%, while ensuring secure and compliant access control for corporate clients.",
    ],
  },
  {
    date: "OCT 2018 — APR 2019",
    role: "Information Technology Analyst (Part-Time)",
    company: "K.S.C. IT Limited",
    location: "London, United Kingdom · Alongside undergraduate studies",
    bullets: [
      "Provided IT support to 50+ end-users weekly, covering hardware, software, and network issues.",
      "Reduced ticket resolution time by 40% by introducing a structured triage system.",
      "Installed and configured network devices and trained staff on new technologies to improve productivity.",
    ],
  },
];

export const projects = [
  // ── Web Platforms & Websites ──────────────────────────────────────────────
  {
    num: "01",
    icon: "🎪",
    title: "Eventitt — Services Marketplace",
    desc: "Full-stack event services marketplace for the Pakistani wedding industry. Customers discover and book vendors for decor, catering, makeup and entertainment through a polished storefront, while dedicated admin and vendor dashboards handle listings, bookings, payouts and day-to-day operations.",
    tags: ["React", "JavaScript", "Node.js", "Tailwind CSS", "Vercel"],
    github: "https://github.com/jay2998/Eventitt",
    live: "https://eventitt.vercel.app",
    links: [
      { label: "Admin", url: "https://eventitt.vercel.app/admin" },
      { label: "Vendor", url: "https://eventitt.vercel.app/vendor" },
      { label: "Mobile App", url: "https://github.com/jay2998/Eventittapp" },
    ],
    images: [
      "/images/projects/eventitt-home.jpg",
      "/images/projects/eventitt-admin.jpg",
      "/images/projects/eventitt-vendor.jpg",
    ],
    category: "web",
    publication: null,
  },
  {
    num: "02",
    icon: "🍚",
    title: "Tanveer Traders",
    desc: "Business website for Tanveer Traders — AC repair, AC installation and appliance spare parts services in Lahore, with service listings, company information and customer inquiry workflows.",
    tags: ["PHP", "HTML/CSS", "JavaScript"],
    github: "https://github.com/jay2998/TanveerTraders",
    live: "https://tanveertraders.com",
    links: [],
    images: [
      "/images/projects/tanveer-traders.jpg",
      "/images/projects/tanveer-traders-2.jpg",
      "/images/projects/tanveer-traders-3.jpg",
    ],
    category: "web",
    publication: null,
  },
  {
    num: "03",
    icon: "🌸",
    title: "ZeeScents",
    desc: "E-commerce storefront for ZeeScents fine fragrances — a curated collection of long-lasting perfumes, oud and attars with product catalog, cart and nationwide delivery across Pakistan.",
    tags: ["JavaScript", "E-commerce", "React"],
    github: "https://github.com/jay2998/ZeeScents",
    live: "https://zeescents.com",
    links: [],
    images: [
      "/images/projects/zeescents.jpg",
      "/images/projects/zeescents-2.jpg",
      "/images/projects/zeescents-3.jpg",
      "/images/projects/zeescents-4.jpg",
    ],
    category: "web",
    publication: null,
  },
  {
    num: "04",
    icon: "🏗️",
    title: "DECL — Developex Engineering",
    desc: "Corporate website for DECL (Developex Engineering & Construction, Lahore) — presents civil engineering and construction services, completed projects and company credentials to prospective clients.",
    tags: ["JavaScript", "Corporate Website"],
    github: "https://github.com/jay2998/decl-website",
    live: "https://decl.com.pk",
    links: [],
    images: [
      "/images/projects/decl-website.jpg",
      "/images/projects/decl-website-2.jpg",
      "/images/projects/decl-website-3.jpg",
      "/images/projects/decl-website-4.jpg",
    ],
    category: "web",
    publication: null,
  },

  // ── Mobile Apps ───────────────────────────────────────────────────────────
  {
    num: "05",
    icon: "📱",
    title: "Eventitt Mobile App",
    desc: "Mobile app for the Eventitt services marketplace — customers browse wedding service vendors, compare offerings, book appointments and track bookings, while vendors manage their profiles, availability and incoming requests on mobile.",
    tags: ["JavaScript", "React Native", "Mobile App", "Eventitt Platform"],
    github: "https://github.com/jay2998/Eventittapp",
    live: null,
    links: [],
    images: [],
    category: "mobile",
    publication: null,
  },
  {
    num: "06",
    icon: "🧴",
    title: "ZeeScents App",
    desc: "Flutter mobile app for ZeeScents — browse fragrance collections, view detailed product pages, manage cart and checkout with nationwide delivery across Pakistan.",
    tags: ["Dart", "Flutter", "E-commerce"],
    github: "https://github.com/jay2998/zeescentsapp",
    live: null,
    links: [],
    images: [],
    category: "mobile",
    publication: null,
  },
  {
    num: "07",
    icon: "🏠",
    title: "RealLuxia Gold — Property App",
    desc: "Flutter property application for RealLuxia Gold — property listings with details, images and inquiry management built for real estate clients.",
    tags: ["Dart", "Flutter", "Real Estate"],
    github: "https://github.com/jay2998/REALUXIAGOLD",
    live: null,
    links: [],
    images: [],
    category: "mobile",
    publication: null,
  },
  {
    num: "08",
    icon: "🌿",
    title: "Herbal App",
    desc: "Mobile/web application for an herbal products brand — product catalog with categories, product details and ordering for natural wellness products.",
    tags: ["JavaScript", "Mobile App", "E-commerce"],
    github: "https://github.com/jay2998/HerbalApp",
    live: null,
    links: [],
    images: [],
    category: "mobile",
    publication: null,
  },
  {
    num: "09",
    icon: "💻",
    title: "IT Store App",
    desc: "Flutter e-commerce app for an IT store — browse computers, components and tech accessories, manage cart and complete purchases.",
    tags: ["Dart", "Flutter", "E-commerce"],
    github: "https://github.com/jay2998/ITStoreApp",
    live: null,
    links: [],
    images: [],
    category: "mobile",
    publication: null,
  },
  {
    num: "10",
    icon: "👕",
    title: "Clothing Brand App",
    desc: "Mobile app for a clothing brand — browse collections and product catalog, view item details and place orders.",
    tags: ["Mobile App", "E-commerce", "Fashion"],
    github: "https://github.com/jay2998/ClothingApp",
    live: null,
    links: [],
    images: [],
    category: "mobile",
    publication: null,
  },

  // ── IT & Engineering Projects ─────────────────────────────────────────────
  {
    num: "11",
    icon: "🛍️",
    title: "Point-of-Sale (POS) System",
    desc: "Full-featured POS system built at Afaq Technologies for managing sales transactions, billing, and inventory tracking, with a SQL-backed database for persistent, reliable record-keeping.",
    tags: ["React", "JSX", "Node.js", "SQL", "Tailwind CSS"],
    github: null,
    live: "https://pos.afaqmis.com/login",
    links: [],
    images: [],
    category: "it",
    publication: null,
  },
  {
    num: "12",
    icon: "🏠",
    title: "IoT Automation & Security Platform",
    desc: "Secure web-based IoT platform for remotely monitoring and controlling electrical components — Arduino/Raspberry Pi hardware paired with a real-time dashboard and role-based access control for different user types.",
    tags: ["Arduino", "Raspberry Pi", "Web Dashboard", "IoT"],
    github: "https://github.com/jay2998/dashboard-iot",
    live: null,
    links: [],
    images: [],
    category: "it",
    publication: null,
  },
  {
    num: "13",
    icon: "🚗",
    title: "Driver Monitoring System",
    desc: "Edge-based driver safety system using computer vision on NVIDIA Jetson — real-time detection of drowsiness and distraction with live in-cabin alerts to prevent accidents.",
    tags: ["Raspberry Pi", "NVIDIA Jetson Nano", "Python", "OpenCV"],
    github: null,
    live: null,
    links: [],
    images: [],
    category: "it",
    publication: "https://ecasp.ece.iit.edu/publications/2012-present/2023-12.pdf",
  },
  {
    num: "14",
    icon: "📱",
    title: "COVID-19 Contact Tracing App",
    desc: "Privacy-preserving Android contact tracing app using Bluetooth Low Energy beacons for anonymous proximity detection and exposure notification, with a published research paper on the identity broadcast protocol.",
    tags: ["Android", "Bluetooth BLE", "Java", "Beacon Tech"],
    github: "https://github.com/jay2998/ContactTracingApp",
    live: null,
    links: [],
    images: [],
    category: "it",
    publication: "https://www.researchgate.net/publication/353808582_Privacy-preserving_Identity_Broadcast_for_Contact_Tracing_Applications",
  },
];

export const caseStudies = [
  {
    num: "CS·01",
    icon: "🚗",
    title: "Driver Monitoring System",
    category: "Computer Vision · Edge AI · Automotive Safety",
    problem:
      "Driver drowsiness and distraction are leading causes of road accidents. Existing solutions were either cloud-dependent (unusable without connectivity) or too bulky for real-world vehicles.",
    approach:
      "Built a real-time computer vision pipeline running entirely on an NVIDIA Jetson Nano edge device — facial landmark detection tracks eye aspect ratio and head pose to flag drowsiness and inattentiveness, triggering live in-cabin alerts without any cloud dependency.",
    outcome:
      "Achieved low-latency detection suitable for in-vehicle use and published the work through the ECASP research track at IIT.",
    publication: "https://ecasp.ece.iit.edu/publications/2012-present/2023-12.pdf",
    tags: ["Raspberry Pi", "Jetson Nano", "Python", "OpenCV", "Edge AI"],
  },
  {
    num: "CS·02",
    icon: "📶",
    title: "COVID-19 Contact Tracing App",
    category: "Mobile · Bluetooth LE · Privacy Engineering",
    problem:
      "Manual contact tracing during COVID-19 was slow and raised privacy concerns — health authorities needed proximity detection that worked offline and couldn't identify individuals.",
    approach:
      "Designed an Android app using Bluetooth Low Energy beacons for anonymous proximity detection. Exposure tokens rotate continuously and identity broadcasts are cryptographically blinded so encounters can't be linked back to a person.",
    outcome:
      "Delivered a working privacy-preserving tracing prototype and published the identity broadcast protocol on ResearchGate.",
    publication: "https://www.researchgate.net/publication/353808582_Privacy-preserving_Identity_Broadcast_for_Contact_Tracing_Applications",
    tags: ["Android", "Bluetooth BLE", "Java", "Privacy", "Epidemiology"],
  },
  {
    num: "CS·03",
    icon: "🏠",
    title: "IoT Home Automation Platform",
    category: "IoT · Embedded Systems · Web Dashboard",
    problem:
      "Homeowners needed a single, secure interface to monitor and control electrical components remotely — most consumer solutions were either expensive, vendor-locked, or lacked proper access control.",
    approach:
      "Paired Arduino and Raspberry Pi nodes with a custom web dashboard. Implemented role-based access control so different household members get appropriate permissions, with real-time status feedback over the local network.",
    outcome:
      "A working end-to-end smart-home prototype demonstrating secure remote device control with granular user roles.",
    publication: null,
    tags: ["Arduino", "Raspberry Pi", "IoT", "WebSockets", "RBAC"],
  },
]

export const clients = [
  {
    name: "DECL — Developex Engineering & Construction",
    desc: "Corporate website for engineering & construction services",
    url: "https://decl.com.pk",
    logo: "/images/clients/decl-logo.png",
  },
  {
    name: "Tanveer Traders",
    desc: "Business website — AC repair & appliance services, Lahore",
    url: "https://tanveertraders.com",
    logo: "/images/clients/tanveer-logo.png",
  },
]

export const education = [
  {
    degree: "MASTER OF ENGINEERING",
    title: "Wireless Communications & Computer Networking",
    uni: "Illinois Institute of Technology",
    location: "Chicago, USA",
    desc: "Graduate study focused on wireless network design, secure communications, and advanced networking protocols.",
  },
  {
    degree: "BACHELOR OF ENGINEERING (HONS)",
    title: "Telecommunications & Network Engineering",
    uni: "University of Bedfordshire",
    location: "Luton, United Kingdom",
    desc: "Undergraduate study covering network engineering fundamentals, telecommunications systems, and applied electronics.",
  },
];