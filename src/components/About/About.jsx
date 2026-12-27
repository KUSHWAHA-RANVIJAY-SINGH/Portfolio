import { FaGraduationCap, FaBriefcase, FaBullseye, FaKey, FaServer, FaJava } from 'react-icons/fa'
import {
  SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiExpress,
  SiMongodb, SiMongoose, SiMysql, SiFirebase,
  SiJavascript, SiTailwindcss, SiGit, SiGithub,
  SiPostman, SiVercel, SiNetlify, SiAmazons3, SiCloudinary,
  SiHtml5, SiCss3, SiThreedotjs, SiSocketdotio,
  SiDocker, SiRedis,
} from 'react-icons/si'

/* ─── Skill category definitions ─────────────────────────────── */
const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend & Interactive UI',
    accent: 'text-sky-600 dark:text-sky-400',
    dot: 'bg-sky-500',
    skills: [
      { icon: <SiTypescript className="text-blue-600" />, label: 'TypeScript' },
      { icon: <SiNextdotjs className="text-slate-900 dark:text-white" />, label: 'Next.js' },
      { icon: <SiReact className="text-sky-500" />, label: 'React.js' },
      { icon: <SiJavascript className="text-yellow-500" />, label: 'JavaScript (ES6+)' },
      { icon: <SiTailwindcss className="text-cyan-500" />, label: 'Tailwind CSS' },
      { icon: <SiThreedotjs className="text-slate-800 dark:text-slate-200" />, label: 'Three.js / R3F' },
      { icon: <SiHtml5 className="text-orange-500" />, label: 'HTML5' },
      { icon: <SiCss3 className="text-blue-500" />, label: 'CSS3' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Languages',
    accent: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
    skills: [
      { icon: <SiNodedotjs className="text-green-600" />, label: 'Node.js' },
      { icon: <SiExpress className="text-slate-700 dark:text-slate-300" />, label: 'Express.js' },
      { icon: <FaServer className="text-indigo-500" />, label: 'REST APIs' },
      { icon: <SiSocketdotio className="text-slate-800 dark:text-slate-200" />, label: 'Socket.io' },
      { icon: <FaKey className="text-amber-500" />, label: 'JWT & NextAuth' },
      { icon: <FaJava className="text-orange-600" />, label: 'Java (DSA)' },
    ],
  },
  {
    id: 'database',
    label: 'Databases & Caching',
    accent: 'text-teal-600 dark:text-teal-400',
    dot: 'bg-teal-500',
    skills: [
      { icon: <SiMongodb className="text-green-600" />, label: 'MongoDB' },
      { icon: <SiMongoose className="text-red-500" />, label: 'Mongoose' },
      { icon: <SiMysql className="text-blue-600" />, label: 'MySQL' },
      { icon: <SiRedis className="text-red-600" />, label: 'Redis' },
      { icon: <SiFirebase className="text-amber-500" />, label: 'Firebase' },
    ],
  },
  {
    id: 'tools',
    label: 'DevOps, Cloud & Tools',
    accent: 'text-orange-600 dark:text-orange-400',
    dot: 'bg-orange-500',
    skills: [
      { icon: <SiDocker className="text-sky-500" />, label: 'Docker' },
      { icon: <SiGit className="text-orange-600" />, label: 'Git' },
      { icon: <SiGithub className="text-slate-900 dark:text-white" />, label: 'GitHub' },
      { icon: <SiVercel className="text-slate-900 dark:text-white" />, label: 'Vercel' },
      { icon: <SiCloudinary className="text-blue-500" />, label: 'Cloudinary' },
      { icon: <SiAmazons3 className="text-amber-500" />, label: 'AWS S3' },
      { icon: <SiPostman className="text-orange-500" />, label: 'Postman' },
      { icon: <SiNetlify className="text-teal-500" />, label: 'Netlify' },
    ],
  },
]

/* ─── Single skill chip ───────────────────────────────────────── */
const SkillChip = ({ icon, label }) => (
  <div className="
    flex items-center gap-2.5
    bg-slate-50 dark:bg-slate-700/70
    border border-slate-200 dark:border-slate-600
    rounded-lg px-3 py-2.5
    hover:-translate-y-0.5 hover:shadow-md
    hover:border-orange-400 dark:hover:border-orange-500
    hover:bg-orange-50/70 dark:hover:bg-slate-700
    transition-all duration-200
    cursor-default select-none
  ">
    <span className="text-lg leading-none flex-shrink-0">{icon}</span>
    <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap truncate">
      {label}
    </span>
  </div>
)

/* ─── Category block ──────────────────────────────────────────── */
const CategoryBlock = ({ label, accent, dot, skills }) => (
  <div>
    <div className="flex items-center gap-2 mb-3">
      <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${dot}`} />
      <h3 className={`text-xs sm:text-sm font-bold uppercase tracking-widest ${accent}`}>{label}</h3>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {skills.map(({ icon, label: skillLabel }) => (
        <SkillChip key={skillLabel} icon={icon} label={skillLabel} />
      ))}
    </div>
  </div>
)

/* ─── About component ─────────────────────────────────────────── */
function About() {
  return (
    <section id='About' name='About' className='max-w-screen-2xl container mx-auto px-4 md:px-12 lg:px-20 py-20'>

      {/* ── Section Header ─────────────────────────────────────── */}
      <div className='text-center mb-14'>
        <h2 className='text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4'>
          About Me
        </h2>
        <div className='w-20 h-1 bg-orange-500 mx-auto rounded-full mb-6'></div>
        <p className='text-base md:text-lg text-slate-700 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed'>
          I am a Full-Stack Software Developer focused on designing and shipping reliable,
          production-ready web applications. My core work spans TypeScript, Next.js, React,
          and Node.js, alongside Docker containerization, hybrid databases, and problem-solving in Java.
        </p>
      </div>

      {/* ── Info Cards (balanced 3-col grid on desktop) ────────── */}
      <div className='grid md:grid-cols-3 gap-6 lg:gap-8 mb-10'>

        {/* Education */}
        <div className='bg-white dark:bg-slate-800 rounded-xl p-7 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col'>
          <div className='flex items-center mb-4'>
            <div className='bg-orange-100 dark:bg-orange-900/30 p-3 rounded-lg mr-3.5'>
              <FaGraduationCap className='text-orange-500 dark:text-orange-400 text-xl' />
            </div>
            <h3 className='text-xl font-bold text-slate-900 dark:text-white'>
              Education &amp; Training
            </h3>
          </div>
          <p className='text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed'>
            Pursuing B.Tech in Computer Science at Marwadi University, Gujarat.
            Strengthened foundations with intensive full-stack engineering training and consistent DSA practice in Java.
          </p>
        </div>

        {/* Engineering Experience */}
        <div className='bg-white dark:bg-slate-800 rounded-xl p-7 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col'>
          <div className='flex items-center mb-4'>
            <div className='bg-orange-100 dark:bg-orange-900/30 p-3 rounded-lg mr-3.5'>
              <FaBriefcase className='text-orange-500 dark:text-orange-400 text-xl' />
            </div>
            <h3 className='text-xl font-bold text-slate-900 dark:text-white'>
              Engineering Experience
            </h3>
          </div>
          <p className='text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed'>
            Built and deployed 10+ full-stack products including a 3D exhibition stall configurator,
            wedding services marketplace, AI code reviewer, and hybrid SQL/NoSQL e-commerce systems.
          </p>
        </div>

        {/* Mission Statement */}
        <div className='bg-white dark:bg-slate-800 rounded-xl p-7 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-700 flex flex-col'>
          <div className='flex items-center mb-4'>
            <div className='bg-orange-100 dark:bg-orange-900/30 p-3 rounded-lg mr-3.5'>
              <FaBullseye className='text-orange-500 dark:text-orange-400 text-xl' />
            </div>
            <h3 className='text-xl font-bold text-slate-900 dark:text-white'>
              Engineering Focus
            </h3>
          </div>
          <p className='text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed'>
            Writing clean, maintainable architectures across full-stack TypeScript, REST &amp; real-time APIs,
            and Dockerized deployments that solve real business workflows.
          </p>
        </div>

      </div>

      {/* ── Skills & Expertise — full-width categorized card ────── */}
      <div className='bg-white dark:bg-slate-800 rounded-xl p-7 md:p-8 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-700'>
        <div className='flex items-center mb-8'>
          <div className='bg-orange-100 dark:bg-orange-900/30 p-3 rounded-lg mr-4'>
            <span className='text-orange-500 dark:text-orange-400 text-lg font-bold font-mono'>{`</>`}</span>
          </div>
          <div>
            <h3 className='text-2xl font-bold text-slate-900 dark:text-white'>
              Skills &amp; Tech Stack
            </h3>
            <p className='text-sm text-slate-500 dark:text-slate-400 mt-0.5'>
              Technologies and tools I build and ship with
            </p>
          </div>
        </div>

        <div className='space-y-8'>
          {skillCategories.map(({ id, label, accent, dot, skills }) => (
            <CategoryBlock
              key={id}
              label={label}
              accent={accent}
              dot={dot}
              skills={skills}
            />
          ))}
        </div>
      </div>

    </section>
  )
}

export default About