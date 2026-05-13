export default function AmitAIPortfolio() { return ( <div className="min-h-screen bg-black text-white overflow-hidden relative font-sans"> {/* Animated Background */} <div className="absolute inset-0 overflow-hidden"> <div className="absolute w-72 h-72 bg-cyan-500 opacity-20 blur-3xl rounded-full top-10 left-10 animate-pulse"></div> <div className="absolute w-96 h-96 bg-purple-500 opacity-20 blur-3xl rounded-full bottom-10 right-10 animate-pulse"></div> </div>

{/* Navbar */}
  <nav className="relative z-10 flex justify-between items-center px-8 py-6 border-b border-white/10 backdrop-blur-lg bg-white/5">
    <h1 className="text-2xl font-bold tracking-widest text-cyan-400">
      AMIT AI
    </h1>

    <ul className="flex gap-6 text-sm uppercase tracking-wider text-gray-300">
      <li className="hover:text-cyan-400 transition">Home</li>
      <li className="hover:text-cyan-400 transition">About</li>
      <li className="hover:text-cyan-400 transition">Education</li>
      <li className="hover:text-cyan-400 transition">Skills</li>
      <li className="hover:text-cyan-400 transition">Contact</li>
    </ul>
  </nav>

  {/* Hero Section */}
  <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-28">
    <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-10 max-w-4xl shadow-2xl">
      <h2 className="text-5xl md:text-7xl font-extrabold leading-tight">
        Hi, I'm <span className="text-cyan-400">Amit Kumar</span>
      </h2>

      <p className="mt-6 text-xl text-gray-300 leading-relaxed">
        Frontend Web Developer & BCA Student
      </p>

      <div className="mt-4 text-cyan-300 text-lg font-mono animate-pulse">
        AI Frontend Developer | React Enthusiast | Creative Designer
      </div>

      <p className="mt-4 text-gray-400 max-w-2xl mx-auto leading-relaxed">
        I create futuristic AI-inspired web experiences with modern frontend
        technologies, animations, and responsive interfaces.
      </p>

      <div className="mt-8 flex gap-4 justify-center flex-wrap">
        <button className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold shadow-lg shadow-cyan-500/40">
          Explore Portfolio
        </button>

        <button className="px-6 py-3 rounded-2xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition font-semibold">
          Contact Me
        </button>
      </div>
    </div>
  </section>

  {/* About Section */}
  <section className="relative z-10 px-6 md:px-16 py-16">
    <div className="grid md:grid-cols-2 gap-10">
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 transition duration-300">
        <h3 className="text-3xl font-bold text-cyan-400 mb-4">
          About Me
        </h3>

        <p className="text-gray-300 leading-relaxed">
          I'm Amit Kumar, a passionate frontend web developer who loves
          creating advanced and futuristic websites. Currently, I am
          pursuing my BCA course and studying in the 2nd semester.
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 transition duration-300">
        <h3 className="text-3xl font-bold text-purple-400 mb-4">
          Education
        </h3>

        <p className="text-gray-300 leading-relaxed">
          Bachelor of Computer Applications (BCA)
          <br />
          Current Semester: 2nd Semester
          <br />
          Focus: Web Development, Frontend Design, AI-inspired Interfaces
        </p>
      </div>
    </div>
  </section>

  {/* Skills Section */}
  <section className="relative z-10 px-6 md:px-16 py-16">
    <h3 className="text-4xl font-bold text-center text-cyan-400 mb-12">
      My Skills
    </h3>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {[
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "UI/UX Design",
        "Responsive Design",
        "Frontend Development",
        "GitHub",
        "AI UI Design",
      ].map((skill, index) => (
        <div
          key={index}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-lg hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition"
        >
          <p className="font-semibold text-lg">{skill}</p>
        </div>
      ))}
    </div>
  </section>

  {/* Projects Section */}
  <section className="relative z-10 px-6 md:px-16 py-16">
    <h3 className="text-4xl font-bold text-center text-cyan-400 mb-12">
      Featured Projects
    </h3>

    <div className="grid md:grid-cols-3 gap-8">
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 transition duration-300">
        <h4 className="text-2xl font-bold text-cyan-300 mb-3">
          AI Portfolio Website
        </h4>
        <p className="text-gray-300">
          Advanced futuristic portfolio website with React and Tailwind CSS.
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 transition duration-300">
        <h4 className="text-2xl font-bold text-purple-300 mb-3">
          Responsive Web App
        </h4>
        <p className="text-gray-300">
          Mobile-friendly responsive frontend application with modern UI.
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 transition duration-300">
        <h4 className="text-2xl font-bold text-pink-300 mb-3">
          Creative Dashboard
        </h4>
        <p className="text-gray-300">
          Stylish dashboard design inspired by AI systems and smart interfaces.
        </p>
      </div>
    </div>
  </section>

  {/* AI Dashboard Cards */}
  <section className="relative z-10 px-6 md:px-16 py-16">
    <h3 className="text-4xl font-bold text-center text-purple-400 mb-12">
      AI System Overview
    </h3>

    <div className="grid md:grid-cols-3 gap-8">
      <div className="bg-gradient-to-br from-cyan-500/20 to-transparent border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 transition duration-300">
        <h4 className="text-2xl font-bold text-cyan-300 mb-3">
          Creative Design
        </h4>
        <p className="text-gray-300">
          Advanced futuristic UI with smooth animations and AI-inspired
          layouts.
        </p>
      </div>

      <div className="bg-gradient-to-br from-purple-500/20 to-transparent border border-purple-500/20 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 transition duration-300">
        <h4 className="text-2xl font-bold text-purple-300 mb-3">
          Responsive UI
        </h4>
        <p className="text-gray-300">
          Fully optimized for mobile, tablet, and desktop devices.
        </p>
      </div>

      <div className="bg-gradient-to-br from-pink-500/20 to-transparent border border-pink-500/20 rounded-3xl p-8 backdrop-blur-xl hover:scale-105 transition duration-300">
        <h4 className="text-2xl font-bold text-pink-300 mb-3">
          Smart Interface
        </h4>
        <p className="text-gray-300">
          Modern frontend architecture with elegant and smooth user
          experience.
        </p>
      </div>
    </div>
  </section>

  {/* Contact */}
  <section className="relative z-10 px-6 md:px-16 py-20">
    <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center backdrop-blur-xl">
      <h3 className="text-4xl font-bold text-cyan-400 mb-4">
        Contact Me
      </h3>

      <p className="text-gray-300 max-w-2xl mx-auto">
        Interested in working together or creating futuristic web projects? Let's connect and build something amazing.
      </p>

      <div className="mt-8 space-y-3 text-gray-300 text-lg">
        <p>📧 Email: amitarya84093@gmail.com</p>
        <p>📱 Phone: 9546136912</p>
        <p>
          📸 Instagram: 
          <a
            href="https://www.instagram.com/amit___07x__ff"
            target="_blank"
            className="text-pink-400 hover:underline ml-1"
          >
            @amit___07x__ff
          </a>
        </p>

        <p>
          💼 LinkedIn:
          <a
            href="https://www.linkedin.com/in/Amit yadav"
            target="_blank"
            className="text-cyan-400 hover:underline ml-1"
          >
            Amit Yadav
          </a>
        </p>
      </div>

      <div className="flex justify-center gap-6 mt-8 flex-wrap">
        <a href="https://github.com" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-2xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition font-semibold">
          GitHub
        </a>

        <a href="https://www.linkedin.com/in/Amit yadav" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-2xl border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black transition font-semibold">
          LinkedIn
        </a>

        <a href="https://www.instagram.com/amit___07x__ff" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-2xl border border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-black transition font-semibold">
          Instagram
        </a>
      </div>

      <button className="mt-8 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 rounded-2xl text-black font-bold transition shadow-lg shadow-cyan-500/30">
        Connect Now
      </button>
    </div>
  </section>

  {/* Footer */}
  <footer className="relative z-10 text-center py-8 border-t border-white/10 text-gray-500 text-sm">
    © 2026 Amit Kumar | AI Frontend Portfolio
  </footer>
</div>

); }