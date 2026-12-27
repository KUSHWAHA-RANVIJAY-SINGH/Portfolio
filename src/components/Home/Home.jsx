import { IoMdDownload } from "react-icons/io";
import { ReactTyped } from "react-typed";
import { FaProjectDiagram, FaLayerGroup, FaCode, FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { Link } from "react-scroll";
import resumePDF from '../../assets/Resume.pdf';
import developer from '../../assets/Side_img.png';

const highlights = [
  { icon: <FaProjectDiagram className="text-orange-500 text-xl flex-shrink-0" />, text: "10+ Full-Stack & Production Projects" },
  { icon: <FaLayerGroup className="text-orange-500 text-xl flex-shrink-0" />, text: "Marketplaces, 3D Configurators & AI Tooling" },
  { icon: <FaCode className="text-orange-500 text-xl flex-shrink-0" />, text: "TypeScript · Next.js · React · Node.js · Docker" },
];

function Home() {
  return (
    <section
      id="Home"
      name="Home"
      className="min-h-screen max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-center px-4 sm:px-6 md:px-12 lg:px-20 pt-24 pb-12 md:pt-20 md:pb-8 gap-10"
    >
      {/* ── Left ───────────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-center items-start text-left space-y-5 max-w-full md:max-w-2xl w-full">

        <span className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium tracking-wide">
          Hello, I&apos;m
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
          Ranvijay Singh<br />
          <span className="text-orange-500">Kushwaha</span>
        </h1>

        <div className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-500 flex items-center min-h-[2.5rem]">
          <ReactTyped
            strings={[
              "Full Stack Software Developer",
              "TypeScript & Next.js Engineer",
              "MERN & Backend Architect",
              "Building Scalable Systems"
            ]}
            typeSpeed={55}
            backSpeed={35}
            backDelay={1800}
            loop
          />
        </div>

        <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
          Designing and shipping reliable, production-ready web applications, real-time systems,
          and containerized backend APIs from Rajkot, India.
        </p>

        {/* ── Highlight chips ─────────────────────────── */}
        <div className="flex flex-col gap-2.5 w-full max-w-lg pt-1">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-sm hover:shadow-md hover:border-orange-400 dark:hover:border-orange-500 transition-all duration-200"
            >
              {item.icon}
              <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        {/* ── CTA Buttons ─────────────────────────────── */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 w-full">
          <a
            href={resumePDF}
            target="_blank"
            rel="noopener noreferrer"
            download="Ranvijay_Singh_Resume.pdf"
            className="btn-orange-glow text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            Download Resume <IoMdDownload className="text-xl" />
          </a>

          <Link
            to="Project"
            smooth={true}
            duration={500}
            offset={-80}
            className="btn-outline-orange font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-slate-800 dark:text-white cursor-pointer text-sm sm:text-base"
          >
            Explore Projects <FaArrowRight className="text-sm" />
          </Link>

          <div className="flex items-center gap-2.5 ml-1">
            <a
              href="https://github.com/KUSHWAHA-RANVIJAY-SINGH"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-orange-400 hover:text-orange-500 transition-colors duration-200 shadow-sm"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/ranvijay-singh-abc3037/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-orange-400 hover:text-orange-500 transition-colors duration-200 shadow-sm"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* ── Right (Illustration) ───────────────────────── */}
      <div className="flex-1 flex justify-center items-center mt-4 md:mt-0 w-full">
        <img
          src={developer}
          alt="Full Stack Developer Illustration"
          className="w-64 sm:w-80 md:w-[360px] lg:w-[440px] h-auto object-contain select-none drop-shadow-xl"
          draggable={false}
        />
      </div>
    </section>
  );
}

export default Home;