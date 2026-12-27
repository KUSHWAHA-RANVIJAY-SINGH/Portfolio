import { useState } from "react";
import { FaExternalLinkAlt, FaCode } from "react-icons/fa";
import Logo from "../assets/Logo.webp";
import Inventory from "../assets/Inventory.png";
import Vehicle_logo from "../assets/Vehicle.png";
import Utsavmate from "../assets/utsavmate-logo.png";
import CodeReviewImg from "../assets/Code_Review.png";

/* ─── Inline SVG logos for projects without raster assets ────── */
const KioskraLogo = () => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="40" cy="40" r="40" fill="#0f172a" />
    <polygon points="40,16 62,28 62,52 40,64 18,52 18,28" fill="#1e293b" stroke="#f97316" strokeWidth="2.5" />
    <polyline points="18,28 40,40 62,28" stroke="#fb923c" strokeWidth="2.5" fill="none" />
    <line x1="40" y1="40" x2="40" y2="64" stroke="#f97316" strokeWidth="2.5" />
  </svg>
);

const EcommerceLogo = () => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="40" cy="40" r="40" fill="#1e293b" />
    <path d="M22 26 H28 L33 48 H55 L59 32 H30" stroke="#f97316" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="36" cy="56" r="3.5" fill="#ffffff" />
    <circle cx="52" cy="56" r="3.5" fill="#ffffff" />
  </svg>
);

const DockerLogo = () => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="40" cy="40" r="40" fill="#0c4a6e" />
    <rect x="22" y="34" width="8" height="7" rx="1.5" fill="#38bdf8" />
    <rect x="32" y="34" width="8" height="7" rx="1.5" fill="#38bdf8" />
    <rect x="42" y="34" width="8" height="7" rx="1.5" fill="#38bdf8" />
    <rect x="32" y="25" width="8" height="7" rx="1.5" fill="#7dd3fc" />
    <rect x="42" y="25" width="8" height="7" rx="1.5" fill="#7dd3fc" />
    <path d="M18 44 C18 54 27 59 42 59 C54 59 61 52 63 44 H18 Z" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
  </svg>
);

const GymLogo = () => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="40" cy="40" r="40" fill="#1a1a2e" />
    <rect x="10" y="36" width="12" height="8" rx="4" fill="#ff7a18" />
    <rect x="58" y="36" width="12" height="8" rx="4" fill="#ff7a18" />
    <rect x="20" y="30" width="8" height="20" rx="3" fill="#ff9944" />
    <rect x="52" y="30" width="8" height="20" rx="3" fill="#ff9944" />
    <rect x="28" y="38" width="24" height="4" rx="2" fill="#ffffff" />
  </svg>
);

const LaptopLogo = () => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="40" cy="40" r="40" fill="#0f172a" />
    <rect x="16" y="22" width="48" height="30" rx="4" fill="#1e40af" />
    <rect x="20" y="26" width="40" height="22" rx="2" fill="#93c5fd" />
    <rect x="10" y="53" width="60" height="5" rx="2.5" fill="#334155" />
    <rect x="28" y="51" width="24" height="3" rx="1.5" fill="#64748b" />
    <circle cx="40" cy="37" r="5" fill="#1e40af" />
    <path d="M37 37 L40 34 L43 37 L40 40 Z" fill="#93c5fd" />
  </svg>
);

const DoctorLogo = () => (
  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="40" cy="40" r="40" fill="#0d9488" />
    <path d="M40 58 C40 58 22 46 22 33 C22 23 29 17 38 20 C40 21 40 21 40 21 C40 21 40 21 42 20 C51 17 58 23 58 33 C58 46 40 58 40 58 Z" fill="#ffffff" />
    <rect x="38" y="26" width="4" height="12" rx="1" fill="#0d9488" />
    <rect x="34" y="30" width="12" height="4" rx="1" fill="#0d9488" />
  </svg>
);

/* ─── Chip list component ─────────────────────────────────────── */
const ChipList = ({ chips }) => (
  <div className="flex flex-wrap gap-1.5 justify-center mb-4">
    {chips.map((chip) => (
      <span
        key={chip}
        className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-700/60"
      >
        {chip}
      </span>
    ))}
  </div>
);

/* ─── Logo renderer ───────────────────────────────────────────── */
const ProjectLogo = ({ logo, SvgComponent, title }) => (
  <div className="w-16 h-16 mb-4 rounded-full border-2 border-orange-300 dark:border-orange-500/70 overflow-hidden flex items-center justify-center bg-slate-100 dark:bg-slate-800 flex-shrink-0 shadow-sm">
    {SvgComponent
      ? <SvgComponent />
      : <img src={logo} alt={title} className="w-full h-full object-cover" />
    }
  </div>
);

const CATEGORIES = ["All", "Full-Stack", "AI & 3D", "Client & UI"];

/* ─── Project data ────────────────────────────────────────────── */
const cardItems = [
  {
    id: 1,
    SvgLogo: KioskraLogo,
    title: "Kioskra Exhibitions (3D Platform)",
    category: "AI & 3D",
    badge: "Featured",
    chips: ["Next.js", "TypeScript", "Three.js", "MongoDB", "NextAuth", "Tailwind CSS"],
    bullets: [
      "Interactive 3D exhibition stall configurator built with Three.js & React Three Fiber",
      "Real-time exhibition budget calculator & custom stall layout planner",
      "NextAuth-secured admin CMS with rich-text blog, case studies & Cloudinary media",
      "Responsive portfolio gallery with category filtering and lead capture flows",
    ],
    github: "https://github.com/KUSHWAHA-RANVIJAY-SINGH/Kioskra-Exhibitions",
    Live_link: "https://kioskra-exhibitions.vercel.app",
  },
  {
    id: 2,
    logo: Utsavmate,
    title: "UtsavMate (Event Marketplace)",
    category: "Full-Stack",
    badge: "Featured",
    chips: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Firebase", "Google GenAI"],
    bullets: [
      "Production digital wedding & event marketplace connecting clients with local vendors",
      "Dedicated vendor portal with automated onboarding, portfolio media & Cloudinary pipeline",
      "AI-powered discovery and smart matching via Google GenAI & Groq SDK",
      "Role-based admin panel, real-time lead tracking & New Relic monitoring",
    ],
    github: "https://github.com/KUSHWAHA-RANVIJAY-SINGH/UtsavMate",
    Live_link: "https://utsavmate.in/",
  },
  {
    id: 3,
    logo: CodeReviewImg,
    title: "AI Code Reviewer",
    category: "AI & 3D",
    badge: "AI Tool",
    chips: ["React", "Vite", "Google Gemini AI", "Monaco Editor", "Markdown"],
    bullets: [
      "Automated code review workspace powered by Google Generative AI (Gemini)",
      "Embedded Monaco Editor with multi-language editing and Prism/Highlight.js syntax display",
      "Streams structured Markdown feedback covering bugs, security & clean-code tips",
      "Split-pane developer workflow designed for fast iterative code inspection",
    ],
    github: "https://github.com/KUSHWAHA-RANVIJAY-SINGH/AI-Code-Reviewer",
    Live_link: "https://ai-code-reviewer-omega-taupe.vercel.app",
  },
  {
    id: 4,
    SvgLogo: EcommerceLogo,
    title: "Hybrid E-Commerce Platform",
    category: "Full-Stack",
    chips: ["Next.js", "TypeScript", "Node.js", "MySQL", "MongoDB", "JWT"],
    bullets: [
      "MVC full-stack commerce platform combining MySQL (users/orders) & MongoDB (catalog)",
      "Server-side search, multi-criteria filtering, sorting & persistent shopping cart",
      "Role-based JWT authentication for customers and store administrators",
      "Admin analytics dashboard with SQL revenue aggregation & inventory reporting",
    ],
    github: "https://github.com/KUSHWAHA-RANVIJAY-SINGH/E-COMMERCE_Exam",
    Live_link: "https://e-commerce-exam-sigma.vercel.app",
  },
  {
    id: 5,
    SvgLogo: DoctorLogo,
    title: "MediCare Clinic (Doctor Website)",
    category: "Full-Stack",
    chips: ["React", "Node.js", "Express.js", "MongoDB", "REST API", "Tailwind CSS"],
    bullets: [
      "Full-stack doctor appointment booking and patient record management system",
      "Interactive portal for online appointment scheduling and service displays",
      "Responsive user interface with custom navigation menu and carousels",
      "Secure administrator dashboard for scheduling controls and clinic updates",
    ],
    github: "https://github.com/KUSHWAHA-RANVIJAY-SINGH/Doctor_Website",
    Live_link: "https://doctor-website-kappa.vercel.app/",
  },
  {
    id: 6,
    logo: Vehicle_logo,
    title: "Vehicle Rental System",
    category: "Full-Stack",
    chips: ["React", "Redux Toolkit", "Node.js", "MongoDB", "Stripe", "JWT"],
    bullets: [
      "Complete car & bike rental platform with search, price/brand filtering & availability",
      "Date-range booking workflow with pickup/drop-off selection & Stripe checkout",
      "Admin dashboard for fleet CRUD, booking approvals & revenue analytics",
      "JWT authentication and booking history tracking deployed on Vercel",
    ],
    github: "https://github.com/KUSHWAHA-RANVIJAY-SINGH/Vehicle-Rental-System",
    Live_link: "https://vehicle-rental-system-wheat-six.vercel.app/",
  },
  {
    id: 7,
    logo: Inventory,
    title: "Inventory Management System",
    category: "Full-Stack",
    chips: ["React", "Node.js", "Express.js", "MongoDB", "REST API", "Tailwind CSS"],
    bullets: [
      "Comprehensive inventory tracking & warehouse management platform",
      "Real-time stock level updates, low-stock alerts & product categorization",
      "Supplier management with structured reporting dashboard",
      "Role-based access control for staff and administrators",
    ],
    github: "https://gitlab.com/ce_major/inventorymanagement",
    Live_link: "https://invsys-frontend.vercel.app/",
  },
  {
    id: 8,
    logo: Logo,
    title: "Real Time Chat Application",
    category: "Full-Stack",
    chips: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT"],
    bullets: [
      "Real-time bidirectional messaging powered by WebSockets (Socket.io)",
      "Secure user registration and session handling with JWT authentication",
      "Supports both one-to-one direct messages and group chat rooms",
      "Responsive chat UI built on scalable MERN architecture",
    ],
    github: "https://github.com/KUSHWAHA-RANVIJAY-SINGH/Real_Time_Chat_Application",
  },
  {
    id: 9,
    SvgLogo: DockerLogo,
    title: "Docker Architecture Lab",
    category: "Full-Stack",
    chips: ["Docker", "Node.js", "Layer Caching", "Network Bridges", "Compose"],
    bullets: [
      "Hands-on backend containerization lab for Dockerizing Node.js microservices",
      "Multi-container orchestration using custom Docker bridge networks",
      "Optimized Dockerfile layer caching and port-conflict resolution patterns",
      "Reproducible local-to-production environment configuration practices",
    ],
    github: "https://github.com/KUSHWAHA-RANVIJAY-SINGH/Docker-Learn",
  },
  {
    id: 10,
    SvgLogo: GymLogo,
    title: "Gym Management Website",
    category: "Client & UI",
    chips: ["React", "Node.js", "MongoDB", "REST API", "Tailwind CSS"],
    bullets: [
      "Lead-generation focused fitness studio website with crisp landing sections",
      "Dedicated showcases for membership plans, transformation gallery & trainers",
      "Integrated WhatsApp inquiry workflow for instant direct client leads",
      "Clean, responsive UI tailored for fitness club owners",
    ],
    Live_link: "https://gymdemo.hitechcrest.com/",
  },
  {
    id: 11,
    SvgLogo: LaptopLogo,
    title: "Laptop E-Commerce Showcase",
    category: "Client & UI",
    chips: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    bullets: [
      "Modern electronics storefront featuring product catalog and cart workflow",
      "Implemented category filtering, responsive grid UI, and smooth checkout flow",
      "Designed for small businesses to launch online product sales quickly",
      "Structured component architecture ready for admin inventory expansion",
    ],
    Live_link: "https://demo.hitechcrest.com/",
  },
];

function Project() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems =
    selectedCategory === "All"
      ? cardItems
      : cardItems.filter((item) => item.category === selectedCategory);

  return (
    <section
      name="Project"
      id="Project"
      className="max-w-screen-2xl container mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-20"
    >
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Featured Projects
        </h2>
        <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full mb-5" />
        <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-base md:text-lg">
          Production web applications, AI developer tools, and full-stack systems built end-to-end.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-10">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-orange-500 text-white shadow-md"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-orange-400"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredItems.map(({ id, logo, SvgLogo, title, badge, bullets, chips, github, Live_link }) => (
          <article
            key={id}
            className="relative project-card w-full border border-slate-200 dark:border-slate-700 rounded-2xl shadow-md p-6 flex flex-col items-center text-center hover:border-orange-400 dark:hover:border-orange-500 bg-white dark:bg-slate-800 h-full"
          >
            {badge && (
              <span className="absolute top-4 right-4 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                {badge}
              </span>
            )}

            {/* Logo */}
            <ProjectLogo logo={logo} SvgComponent={SvgLogo} title={title} />

            {/* Title */}
            <h3 className="font-bold text-lg mb-3 text-slate-900 dark:text-white leading-snug">
              {title}
            </h3>

            {/* Tech Chips */}
            <ChipList chips={chips} />

            {/* Bullet Points */}
            <ul className="text-left text-sm text-slate-600 dark:text-slate-300 space-y-2 mb-6 w-full flex-grow">
              {bullets.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-orange-500 mt-0.5 flex-shrink-0">▸</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Action Buttons */}
            <div className="mt-auto flex flex-row flex-wrap gap-3 w-full justify-center pt-2 border-t border-slate-100 dark:border-slate-700/80">
              {Live_link && (
                <a
                  href={Live_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-orange-glow text-white font-semibold px-4 py-2 rounded-xl text-sm flex items-center gap-1.5"
                >
                  <FaExternalLinkAlt className="text-xs" /> Live Demo
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-orange text-slate-800 dark:text-white font-semibold px-4 py-2 rounded-xl text-sm flex items-center gap-1.5"
                >
                  <FaCode className="text-sm" /> Source Code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Project;
