import { useState, useEffect } from 'react'

const certificates = [
  {
    id: 8,
    title: "Hackduino'25 Hackathon",
    issuer: "Marwadi University (Circuitology Club)",
    date: "2025",
    image: "/Certificate/Ranvijay Singh.png",
    description: "Participated in Hackduino'25 Arduino-Powered Hackathon celebrating Arduino's 20th Anniversary.",
    downloadUrl: "/Certificate/Ranvijay Singh.png",
    downloadLabel: "Download Certificate",
    category: "Hackathons"
  },
  {
    id: 7,
    title: "Web Nexus Certificate",
    issuer: "Web Development Institute",
    date: "2024",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop",
    description: "Advanced web development certification covering modern frameworks and full-stack technologies.",
    downloadUrl: "/Certificate/Ranvijay_Singh_Web_Nexus.pdf",
    downloadLabel: "Download PDF",
    category: "Web Development"
  },
  {
    id: 6,
    title: "Hack The Mountain",
    issuer: "Hackathon Organizers",
    date: "2024",
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600&h=400&fit=crop",
    description: "Achievement certificate for participating in the prestigious Hack The Mountain hackathon.",
    downloadUrl: "/Certificate/hack_the_mountain.pdf",
    downloadLabel: "Download PDF",
    category: "Hackathons"
  },
  {
    id: 5,
    title: "MU FEST Participation",
    issuer: "Marwadi University",
    date: "2024",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&h=400&fit=crop",
    description: "Participation certificate for MU FEST technical festival showcasing innovative software projects.",
    downloadUrl: "/Certificate/MU_FEST.pdf",
    downloadLabel: "Download PDF",
    category: "Events & Competitions"
  },
  {
    id: 3,
    title: "Machine Learning Fundamentals",
    issuer: "Coursera",
    date: "2024",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&h=400&fit=crop",
    description: "Comprehensive course on machine learning algorithms and data science principles.",
    downloadUrl: "/Certificate/Machine_learning.pdf",
    downloadLabel: "Download PDF",
    category: "Data Science"
  },
  {
    id: 4,
    title: "Android Fundamentals",
    issuer: "Google Developers",
    date: "2024",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    description: "Core Android development concepts and best practices for mobile app creation.",
    downloadUrl: "/Certificate/Android_Fundamentals.pdf",
    downloadLabel: "Download PDF",
    category: "Mobile Development"
  },
  {
    id: 1,
    title: "Flutter Development",
    issuer: "Flutter Team",
    date: "2024",
    image: "/Certificate/Flutter.jpg",
    description: "Comprehensive Flutter development certification covering mobile app development with Dart.",
    downloadUrl: "/Certificate/Flutter_for_beginners.pdf",
    downloadLabel: "Download PDF",
    category: "Mobile Development"
  },
  {
    id: 2,
    title: "Apps With Flutter for Beginners",
    issuer: "The Net Ninja",
    date: "2025",
    image: "/Certificate/92201703037_Apps With flutter for begginers by the Net NInja.jpeg",
    description: "Complete guide to building cross-platform mobile applications with the Flutter framework.",
    downloadUrl: "/Certificate/92201703037_Apps With flutter for begginers.pdf",
    downloadLabel: "Download PDF",
    category: "Mobile Development"
  },
]

const Certificate = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    if (!selectedCertificate) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCertificate(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCertificate])

  const categories = [...new Set(certificates.map(c => c.category))]
  const filteredCertificates = selectedCategory === 'All'
    ? certificates
    : certificates.filter(c => c.category === selectedCategory)

  const activeBtn = 'bg-orange-500 text-white shadow-md'
  const inactiveBtn = 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-orange-400'

  return (
    <section id="Certifications" name="Certifications" className="py-20">
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-12 lg:px-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Certifications &amp; Achievements</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full mb-5"></div>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Verified credentials, hackathons, and continuous technical learning milestones.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${selectedCategory === 'All' ? activeBtn : inactiveBtn}`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${selectedCategory === cat ? activeBtn : inactiveBtn}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-md hover:shadow-xl hover:border-orange-400 dark:hover:border-orange-500 transition-all duration-300 overflow-hidden group cursor-pointer flex flex-col"
              onClick={() => setSelectedCertificate(cert)}
            >
              <div className="relative overflow-hidden h-48 bg-slate-100 dark:bg-slate-900">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white dark:bg-slate-700 rounded-full p-3 shadow-lg">
                      <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold text-orange-700 bg-orange-50 dark:bg-orange-900/30 dark:text-orange-300 border border-orange-200 dark:border-orange-700/60 px-2.5 py-0.5 rounded-full">
                    {cert.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{cert.date}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-orange-500 transition-colors duration-200">
                  {cert.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                  Issued by <span className="font-semibold text-slate-700 dark:text-slate-300">{cert.issuer}</span>
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-sm mb-5 line-clamp-2 flex-grow">{cert.description}</p>
                <div className="flex gap-2.5 mt-auto">
                  <button
                    onClick={(e) => { e.stopPropagation(); window.open(cert.downloadUrl, '_blank', 'noopener,noreferrer') }}
                    className="flex-1 bg-orange-500 text-white py-2 px-4 rounded-xl text-sm font-semibold hover:bg-orange-600 transition-colors duration-200 flex items-center justify-center gap-1.5"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    Download
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedCertificate(cert) }}
                    className="flex-1 border border-orange-500 text-orange-600 dark:text-orange-400 py-2 px-4 rounded-xl text-sm font-semibold hover:bg-orange-50 dark:hover:bg-slate-700 transition-colors duration-200 flex items-center justify-center gap-1.5"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-8 py-4 shadow-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">{certificates.length}</div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Total Certifications</div>
            </div>
            <div className="w-px h-8 bg-slate-200 dark:bg-slate-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{categories.length}</div>
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Categories</div>
            </div>
          </div>
        </div>
      </div>

      {selectedCertificate && (
        <div
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedCertificate(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCertificate.title}
        >
          <div
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-start mb-5">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedCertificate.title}</h3>
                <button
                  onClick={() => setSelectedCertificate(null)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-6 items-start">
                <div>
                  <img src={selectedCertificate.image} alt={selectedCertificate.title} className="w-full rounded-xl shadow-md border border-slate-200 dark:border-slate-700" />
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Issuer</h4>
                    <p className="text-slate-900 dark:text-white font-medium mt-0.5">{selectedCertificate.issuer}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Date</h4>
                    <p className="text-slate-900 dark:text-white font-medium mt-0.5">{selectedCertificate.date}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Category</h4>
                    <span className="inline-block text-orange-700 dark:text-orange-300 bg-orange-50 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-700/60 px-3 py-1 rounded-full text-sm font-medium">
                      {selectedCertificate.category}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Description</h4>
                    <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">{selectedCertificate.description}</p>
                  </div>
                  <div className="pt-2">
                    <a
                      href={selectedCertificate.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-orange-500 text-white py-2.5 px-6 rounded-xl font-semibold hover:bg-orange-600 transition-colors duration-200"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      {selectedCertificate.downloadLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Certificate