import { Link } from "react-scroll";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const footerLinks = [
  { label: "Home", to: "Home" },
  { label: "About", to: "About" },
  { label: "Projects", to: "Project" },
  { label: "Certifications", to: "Certifications" },
  { label: "Contact", to: "Contact" },
];

function Footer() {
  return (
    <footer className="py-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-12 lg:px-20">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="mb-5">
            <p className="text-slate-700 dark:text-slate-200 text-base sm:text-lg">
              &copy; {new Date().getFullYear()} <span className="font-semibold">Ranvijay Singh Kushwaha</span>. All rights reserved.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              Full-Stack Software Developer · TypeScript, Next.js, MERN &amp; Docker
            </p>
          </div>

          <div className="mb-7">
            <span className="inline-block bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-full border border-orange-200 dark:border-orange-700/60">
              Open to Full-Stack Opportunities &amp; Collaborations
            </span>
          </div>

          <div className="w-full max-w-2xl pt-7 border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-center items-center gap-x-7 gap-y-3 text-sm font-medium">
            {footerLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                smooth={true}
                duration={500}
                offset={-80}
                className="text-slate-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200 cursor-pointer"
              >
                {label}
              </Link>
            ))}
            <a
              href="https://github.com/KUSHWAHA-RANVIJAY-SINGH"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ranvijay-singh-abc3037/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 inline-flex items-center gap-1.5"
            >
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;