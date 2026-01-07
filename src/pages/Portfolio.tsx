import { useState } from 'react';
import { Menu, X, Github, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight, Zap, LogOut } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 text-white overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-cyan-500/30 bg-slate-950/90 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-3xl font-bold">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Jacob</span>
            <span className="text-cyan-400">.</span>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-cyan-400 hover:text-cyan-300"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block absolute md:relative top-full md:top-0 left-0 md:left-0 right-0 md:right-0 bg-slate-950/95 md:bg-transparent border-b md:border-b-0 border-cyan-500/30`}>
            <div className="flex flex-col md:flex-row gap-8 p-6 md:p-0 md:items-center md:justify-between w-full">
              <div className="flex flex-col md:flex-row gap-8">
                <a href="#home" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-300">Home</a>
                <a href="#about" className="text-slate-300 hover:text-cyan-400 font-medium transition-colors duration-300">About</a>
                <a href="#education" className="text-slate-300 hover:text-cyan-400 font-medium transition-colors duration-300">Education</a>
                <a href="#skills" className="text-slate-300 hover:text-cyan-400 font-medium transition-colors duration-300">Skills</a>
                <a href="#contact" className="text-slate-300 hover:text-cyan-400 font-medium transition-colors duration-300">Contact</a>
              </div>
              <button
                onClick={() => window.location.reload()}
                className="flex items-center gap-2 px-4 py-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg transition-all"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-gradient-to-l from-cyan-500/20 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block">
                <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full text-cyan-400 text-sm font-semibold">Welcome to my portfolio</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-6xl lg:text-8xl font-black leading-tight">
                  Hi, I'm <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">Jacob Aiden</span>
                </h1>
                <p className="text-2xl text-cyan-400 font-bold flex items-center gap-2">
                  <Zap size={28} /> Frontend Developer
                </p>
              </div>

              <p className="text-xl text-slate-300 leading-relaxed max-w-xl">
                I create stunning, high-performance web applications with modern technologies. Passionate about clean code, beautiful design, and exceptional user experiences.
              </p>

              <div className="flex flex-wrap gap-4 pt-6">
                <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50 flex items-center gap-2">
                  Hire Me <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 border-2 border-cyan-500 hover:border-cyan-400 text-cyan-400 hover:text-cyan-300 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-cyan-500/10">
                  Let's Talk
                </button>
              </div>

              <div className="flex gap-6 pt-6">
                <a href="#" className="w-14 h-14 flex items-center justify-center border-2 border-cyan-500 rounded-full hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:border-transparent transition-all duration-300 group">
                  <Github size={20} className="text-cyan-400 group-hover:text-white" />
                </a>
                <a href="#" className="w-14 h-14 flex items-center justify-center border-2 border-cyan-500 rounded-full hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:border-transparent transition-all duration-300 group">
                  <Twitter size={20} className="text-cyan-400 group-hover:text-white" />
                </a>
                <a href="#" className="w-14 h-14 flex items-center justify-center border-2 border-cyan-500 rounded-full hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:border-transparent transition-all duration-300 group">
                  <Linkedin size={20} className="text-cyan-400 group-hover:text-white" />
                </a>
              </div>
            </div>

            <div className="relative flex justify-center items-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 via-blue-500 to-cyan-400 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
              <div className="absolute inset-6 bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
              <div className="relative w-full max-w-sm rounded-3xl border-2 border-cyan-500/50 overflow-hidden shadow-2xl shadow-cyan-500/50 transform hover:scale-105 transition-transform duration-300">
                <img
                  src="/8aef858e-79b1-42d6-8a25-d97f2fb54313.jpg"
                  alt="Jacob"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative py-32 px-6 border-t border-cyan-500/30 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              About <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="max-w-5xl mx-auto bg-gradient-to-br from-slate-900/80 to-cyan-900/40 border border-cyan-500/50 rounded-2xl p-8 md:p-16 shadow-2xl shadow-cyan-500/20 backdrop-blur-sm">
            <div className="grid md:grid-cols-5 gap-12 items-center">
              <div className="md:col-span-2 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-30"></div>
                  <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-2xl border-3 border-cyan-500 overflow-hidden shadow-2xl shadow-cyan-500/50">
                    <img
                      src="/8aef858e-79b1-42d6-8a25-d97f2fb54313.jpg"
                      alt="Jacob"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 space-y-6">
                <h3 className="text-4xl font-bold text-cyan-400">Frontend Developer</h3>
                <p className="text-slate-300 leading-relaxed text-lg">
                  I'm a passionate frontend developer with expertise in creating responsive, modern web applications. My focus is on delivering exceptional user experiences through clean code and innovative design solutions.
                </p>
                <p className="text-slate-400 leading-relaxed text-lg">
                  With a strong foundation in HTML, CSS, and JavaScript, I specialize in building dynamic interfaces using React and modern web technologies. I believe in continuous learning and staying updated with the latest industry trends.
                </p>
                <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50">
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="relative py-32 px-6 border-t border-cyan-500/30 overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              My <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Journey</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            <div>
              <h3 className="text-3xl font-bold text-cyan-400 mb-10">Education</h3>
              <div className="space-y-8">
                {[
                  { title: 'Master Degree in Computer Science', org: 'University', year: '2021 - 2023', desc: 'Advanced studies in software development and web technologies' },
                  { title: 'Bachelor Degree in IT', org: 'University', year: '2017 - 2021', desc: 'Foundation in programming and computer science' },
                  { title: 'Full Stack Web Development', org: 'Online Course', year: '2020 - 2021', desc: 'Comprehensive training in modern web development' }
                ].map((item, idx) => (
                  <div key={idx} className="relative pl-8 border-l-2 border-cyan-500 pb-6">
                    <div className="absolute w-4 h-4 bg-cyan-500 rounded-full -left-3 top-2 shadow-lg shadow-cyan-500/50"></div>
                    <h4 className="text-lg font-bold text-cyan-400 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-400 mb-2">{item.org} • {item.year}</p>
                    <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-400 mb-10">Experience</h3>
              <div className="space-y-8">
                {[
                  { title: 'Senior Frontend Developer', org: 'Tech Company', year: '2023 - Present', desc: 'Leading frontend development for enterprise applications' },
                  { title: 'Frontend Developer', org: 'Digital Agency', year: '2021 - 2023', desc: 'Developed responsive websites and web applications' },
                  { title: 'Junior Web Developer', org: 'Startup', year: '2020 - 2021', desc: 'Learned modern web development practices and technologies' }
                ].map((item, idx) => (
                  <div key={idx} className="relative pl-8 border-l-2 border-blue-500 pb-6">
                    <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-3 top-2 shadow-lg shadow-blue-500/50"></div>
                    <h4 className="text-lg font-bold text-blue-400 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-400 mb-2">{item.org} • {item.year}</p>
                    <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="relative py-32 px-6 border-t border-cyan-500/30 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              My <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-slate-900/80 to-cyan-900/40 border border-cyan-500/50 rounded-2xl p-8 md:p-10 shadow-2xl shadow-cyan-500/20 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-cyan-400 mb-10">Coding Skills</h3>
              <div className="space-y-6">
                {[
                  { name: 'HTML & CSS', level: 95 },
                  { name: 'JavaScript', level: 92 },
                  { name: 'React.js', level: 90 },
                  { name: 'TypeScript', level: 88 }
                ].map((skill, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between mb-3">
                      <span className="text-cyan-400 font-bold text-lg">{skill.name}</span>
                      <span className="text-slate-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-slate-800 rounded-full overflow-hidden shadow-inner">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full shadow-lg shadow-cyan-500/50 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-cyan-500/80"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900/80 to-blue-900/40 border border-blue-500/50 rounded-2xl p-8 md:p-10 shadow-2xl shadow-blue-500/20 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-blue-400 mb-10">Professional Skills</h3>
              <div className="space-y-6">
                {[
                  { name: 'Web Design', level: 88 },
                  { name: 'UI/UX Design', level: 85 },
                  { name: 'Web Performance', level: 92 },
                  { name: 'Problem Solving', level: 95 }
                ].map((skill, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between mb-3">
                      <span className="text-blue-400 font-bold text-lg">{skill.name}</span>
                      <span className="text-slate-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-slate-800 rounded-full overflow-hidden shadow-inner">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full shadow-lg shadow-blue-500/50 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-blue-500/80"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative py-32 px-6 border-t border-cyan-500/30 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              Contact <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Me!</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-slate-900/80 to-cyan-900/40 border border-cyan-500/50 rounded-2xl p-8 shadow-lg shadow-cyan-500/20 text-center hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 group">
              <Mail size={32} className="text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-slate-400">jacob@example.com</p>
            </div>

            <div className="bg-gradient-to-br from-slate-900/80 to-cyan-900/40 border border-cyan-500/50 rounded-2xl p-8 shadow-lg shadow-cyan-500/20 text-center hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 group">
              <Phone size={32} className="text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
              <p className="text-slate-400">+1 (555) 123-4567</p>
            </div>

            <div className="bg-gradient-to-br from-slate-900/80 to-cyan-900/40 border border-cyan-500/50 rounded-2xl p-8 shadow-lg shadow-cyan-500/20 text-center hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-300 group">
              <MapPin size={32} className="text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-white mb-2">Location</h3>
              <p className="text-slate-400">New York, USA</p>
            </div>
          </div>

          <div className="max-w-3xl mx-auto bg-gradient-to-br from-slate-900/80 to-cyan-900/40 border border-cyan-500/50 rounded-2xl p-8 md:p-12 shadow-2xl shadow-cyan-500/20 backdrop-blur-sm">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="px-4 py-3 bg-slate-900/50 border-2 border-cyan-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-300 focus:shadow-lg focus:shadow-cyan-500/50 transition-all duration-300"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="px-4 py-3 bg-slate-900/50 border-2 border-cyan-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-300 focus:shadow-lg focus:shadow-cyan-500/50 transition-all duration-300"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  className="px-4 py-3 bg-slate-900/50 border-2 border-cyan-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-300 focus:shadow-lg focus:shadow-cyan-500/50 transition-all duration-300"
                />
                <input
                  type="text"
                  placeholder="Email Subject"
                  className="px-4 py-3 bg-slate-900/50 border-2 border-cyan-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-300 focus:shadow-lg focus:shadow-cyan-500/50 transition-all duration-300"
                />
              </div>

              <textarea
                placeholder="Your Message"
                rows={6}
                className="w-full px-4 py-3 bg-slate-900/50 border-2 border-cyan-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-300 focus:shadow-lg focus:shadow-cyan-500/50 transition-all duration-300 resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/70"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-cyan-500/30 py-8 px-6 bg-slate-950/50">
        <div className="container mx-auto text-center">
          <p className="text-slate-400">Copyright © 2025 by Jacob Aiden. All rights reserved.</p>
          <p className="text-slate-500 text-sm mt-2">Crafted with passion using modern web technologies</p>
        </div>
      </footer>
    </div>
  );
}
