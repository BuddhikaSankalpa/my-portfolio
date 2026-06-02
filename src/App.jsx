import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
// import { Model } from './models/Reap_the_whirlwind';
import { Model } from './models/Robot';

const ScrollAnimatedModel = () => {
  const modelRef = useRef();

  useFrame((state) => {
    if (modelRef.current) {
      const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      const hoverY = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      const targetX = Math.cos(scrollProgress * Math.PI * 3) * 3.5; 
      const targetRotationY = scrollProgress * Math.PI * 2;

      modelRef.current.position.x += (targetX - modelRef.current.position.x) * 0.05;
      //get bottom of the screen and add hover effect
      modelRef.current.position.y = -5 + hoverY; 
      modelRef.current.rotation.y += (targetRotationY - modelRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={modelRef} position={[3.5, -4.5, -4]} scale={0.045}>//change size and position of the model
      <Model />
    </group>
  );
};

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'experience'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative w-full bg-[#030303] text-white font-sans selection:bg-[#bc13fe] selection:text-white overflow-hidden min-h-screen">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-[#030303] to-[#030303] bg-[length:40px_40px]"></div>
      
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#bc13fe] rounded-full mix-blend-screen blur-[120px] animate-pulse-glow"></div>
        <div className="absolute top-[40%] right-[-10%] w-[40vw] h-[40vw] bg-[#00f3ff] rounded-full mix-blend-screen blur-[120px] animate-pulse-glow" style={{animationDelay: '2s'}}></div>
      </div>

      {/* 3D Canvas */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}> {/* Camera එක ටිකක් පස්සට ගත්තා (8 ඉඳන් 10ට) */}
          
          {/* පරිසරයේ සාමාන්‍ය ආලෝකය වැඩි කළා */}
          <ambientLight intensity={1.5} /> 
          
          {/* ප්‍රධාන ලයිට් වල සැර වැඩි කළා */}
          <directionalLight position={[10, 10, 10]} intensity={5} color="#00f3ff" />
          <directionalLight position={[-10, -10, -10]} intensity={5} color="#bc13fe" />
          
          {/* රොබෝගේ ඉස්සරහින් වැටෙන අලුත් ලයිට් එකක් */}
          <pointLight position={[0, 0, 5]} intensity={4} color="#ffffff" />

          <ScrollAnimatedModel />
          <Environment preset="city" />
        </Canvas>
      </div>

      <div className="relative z-10">
        
        {/* Floating Navbar */}
        <nav className="fixed top-6 w-full flex justify-center z-50 px-4">
          <div className="glass-panel px-8 py-4 rounded-full flex justify-between items-center w-full max-w-4xl transition-all duration-300">
            <h1 className="text-xl font-extrabold tracking-widest uppercase">
              <span className="text-white">SANKALPA</span><span className="text-[#00f3ff]">.</span>
            </h1>
            <ul className="hidden md:flex gap-8 text-xs font-bold tracking-widest uppercase text-gray-400">
              {['hero', 'about', 'skills', 'projects', 'experience'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item}`} 
                    className={`transition-all duration-300 ${activeSection === item ? 'text-[#00f3ff] drop-shadow-[0_0_8px_rgba(0,243,255,0.8)]' : 'hover:text-white'}`}
                  >
                    {item === 'hero' ? 'Home' : item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="hero" className="min-h-screen flex flex-col justify-center px-6 md:px-20 pt-20">
          <div className="glass-panel p-10 md:p-14 rounded-[2rem] max-w-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00f3ff] via-[#bc13fe] to-[#00f3ff] opacity-50 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-300 text-xs font-mono mb-8 tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#00f3ff] animate-pulse"></span>
              Welcome to my portfolio
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter leading-none">
              W.A Buddhika
              <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#bc13fe]">
                Sankalpa
              </span>
            </h1>
            
            <h3 className="text-xl md:text-2xl text-gray-300 mb-6 font-medium tracking-wide">
              Electronics & Computer Science Student
            </h3>
            
            <p className="text-gray-400 mb-10 max-w-md leading-relaxed text-lg">
              University of Kelaniya. Passionate about building modern full-stack web applications and exploring IoT engineering.
            </p>
            
            <div className="flex flex-wrap gap-5">
              <a href="#projects" className="relative inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold text-white transition-all duration-200 bg-[#bc13fe] font-mono rounded-xl hover:bg-[#a00acd] hover:shadow-[0_0_30px_rgba(188,19,254,0.5)] hover:-translate-y-1">
                View Projects
              </a>
              <a href="#" className="relative inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold text-white transition-all duration-200 bg-white/5 border border-white/10 font-mono rounded-xl hover:bg-white/10 hover:border-[#00f3ff]/50 hover:shadow-[0_0_30px_rgba(0,243,255,0.2)] hover:-translate-y-1">
                Download CV
              </a>
            </div>
          </div>
        </section>

        {/* Bento Box About & Education Section */}
        <section id="about" className="min-h-screen flex flex-col justify-center px-6 md:px-10 py-24 overflow-hidden">
          <div className="w-full max-w-[1600px] mx-auto">
            <h2 className="text-5xl font-black mb-12 flex items-center justify-end gap-6 text-white tracking-tight"> 
              About Me
              <span className="w-16 h-1 bg-gradient-to-r from-[#bc13fe] to-[#00f3ff] rounded-full"></span>
            </h2>
            
            <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
              
              {/* Academics Card (දැන් වම් පැත්තට ගත්තා) */}
              <div className="w-full lg:w-[35%] glass-panel p-8 rounded-[2rem] flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 border-t-4 border-t-[#bc13fe] relative z-10">
                <div>
                  <h3 className="text-[#bc13fe] font-mono text-sm uppercase tracking-widest mb-4">Academics</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-white font-bold text-lg">Expected 2028</p>
                      <p className="text-gray-400 text-sm">Graduation Year</p>
                    </div>
                    <div className="w-full h-px bg-white/10"></div>
                    <div>
                      <p className="text-white font-bold">O/L: A-9, C-1</p>
                      <p className="text-white font-bold mt-1">A/L: B-3</p>
                      <p className="text-gray-400 text-sm mt-1">Dharmapala College</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Bio Card (දැන් දකුණු පැත්තට ගත්තා) */}
              {/* දකුණු පැත්තේ එක පොඩ්ඩක් පල්ලෙහාට වෙන්න lg:mt-20 එකතු කරලා තියෙනවා ලස්සනට පේන්න */}
              <div className="w-full lg:w-[40%] glass-panel p-8 rounded-[2rem] flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 relative z-10 lg:mt-20">
                <div>
                  <h3 className="text-[#00f3ff] font-mono text-sm uppercase tracking-widest mb-4">Current Focus</h3>
                  <p className="text-2xl md:text-3xl font-medium text-gray-200 leading-snug mb-6">
                    Bridging the gap between hardware and software as an aspiring <span className="text-white font-bold">IoT Engineer</span>.
                  </p>
                </div>
                <div className="flex flex-col xl:flex-row gap-4">
                  <div className="bg-black/40 border border-white/5 p-4 rounded-2xl flex-1">
                    <span className="block text-xs text-gray-500 font-mono mb-1">Degree</span>
                    <span className="font-semibold text-white">Electronics & Computer Science</span>
                  </div>
                  <div className="bg-black/40 border border-white/5 p-4 rounded-2xl flex-1">
                    <span className="block text-xs text-gray-500 font-mono mb-1">University</span>
                    <span className="font-semibold text-white">University of Kelaniya</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="skills" className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-24 overflow-hidden">
          {/* Card එකේ පළල 45% කරලා, දකුණු අයිනටම (ml-auto) කළා. එතකොට වම් පැත්තේ 55% ක් රොබෝට හිස්ව තියෙනවා */}
          <div className="glass-panel p-10 md:p-14 rounded-[2rem] w-full lg:w-[45%] border-l-4 border-l-[#00f3ff] ml-auto relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-12 text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#bc13fe] tracking-tight">
              Tech Arsenal
            </h2>
            
            <div className="space-y-10">
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 mb-5">Programming Languages</h3>
                <div className="flex flex-wrap gap-3">
                  {['Java', 'C', 'JavaScript', 'Python', 'PHP', 'HTML', 'CSS'].map(skill => (
                    <span key={skill} className="px-5 py-2.5 bg-black/50 rounded-xl text-sm font-medium border border-white/5 hover:border-[#bc13fe]/50 hover:bg-white/5 transition-all cursor-default">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 mb-5">Web Development</h3>
                <div className="flex flex-wrap gap-3">
                  {['React', 'Node.js', 'Express', 'MongoDB', 'Supabase', 'AWS'].map(skill => (
                    <span key={skill} className="px-5 py-2.5 bg-black/50 rounded-xl text-sm font-medium border border-white/5 hover:border-[#00f3ff]/50 hover:bg-white/5 transition-all cursor-default">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 mb-5">Tools & Other</h3>
                <div className="flex flex-wrap gap-3">
                  {['Git', 'GitHub', 'Figma', 'Proteus', 'TensorFlow', 'Video Editing'].map(skill => (
                    <span key={skill} className="px-5 py-2.5 bg-black/50 rounded-xl text-sm font-medium border border-white/5 hover:border-[#bc13fe]/50 hover:bg-white/5 transition-all cursor-default">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-24 relative">
          <div className="flex justify-between items-end mb-16">
             <h2 className="text-5xl font-black text-white tracking-tight">Featured <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#bc13fe] to-[#00f3ff]">Projects</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Project 1 */}
            <div className="glass-panel p-6 rounded-[2rem] group hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
              <div className="h-56 bg-black/50 rounded-2xl mb-6 overflow-hidden relative border border-white/5 group-hover:border-[#bc13fe]/30 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10"></div>
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-2xl font-bold text-white mb-1">Educore & Scholarly</h3>
                  <p className="text-[#bc13fe] text-xs font-mono uppercase">E-Learning Platform</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-6 flex-grow">Comprehensive e-learning platforms built to enhance educational experiences with user-friendly interfaces.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-lg">React</span>
                <span className="text-xs bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-lg">Node.js</span>
              </div>
              <div className="flex gap-4 pt-4 border-t border-white/5">
                <a href="#" className="flex-1 text-center py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold transition-colors">GitHub</a>
                <a href="#" className="flex-1 text-center py-2 bg-[#bc13fe]/20 text-[#bc13fe] hover:bg-[#bc13fe]/30 rounded-xl text-sm font-bold transition-colors">Live Demo</a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="glass-panel p-6 rounded-[2rem] group hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
              <div className="h-56 bg-black/50 rounded-2xl mb-6 overflow-hidden relative border border-white/5 group-hover:border-[#00f3ff]/30 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10"></div>
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-2xl font-bold text-white mb-1">QuantumParts</h3>
                  <p className="text-[#00f3ff] text-xs font-mono uppercase">E-Commerce</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-6 flex-grow">A Cyberpunk-inspired computer parts e-commerce shop with advanced admin panel integration.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-lg">MERN Stack</span>
                <span className="text-xs bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-lg">Tailwind</span>
              </div>
              <div className="flex gap-4 pt-4 border-t border-white/5">
                <a href="#" className="flex-1 text-center py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold transition-colors">GitHub</a>
                <a href="#" className="flex-1 text-center py-2 bg-[#00f3ff]/20 text-[#00f3ff] hover:bg-[#00f3ff]/30 rounded-xl text-sm font-bold transition-colors">Live Demo</a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="glass-panel p-6 rounded-[2rem] group hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
              <div className="h-56 bg-black/50 rounded-2xl mb-6 overflow-hidden relative border border-white/5 group-hover:border-[#bc13fe]/30 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10"></div>
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-2xl font-bold text-white mb-1">Laptop Price AI</h3>
                  <p className="text-[#bc13fe] text-xs font-mono uppercase">Machine Learning</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-6 flex-grow">Machine Learning AI model developed to predict laptop prices accurately based on specifications.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-lg">Python</span>
                <span className="text-xs bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-lg">TensorFlow</span>
              </div>
              <div className="flex gap-4 pt-4 border-t border-white/5">
                <a href="#" className="flex-1 text-center py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold transition-colors">GitHub</a>
                <a href="#" className="flex-1 text-center py-2 bg-[#bc13fe]/20 text-[#bc13fe] hover:bg-[#bc13fe]/30 rounded-xl text-sm font-bold transition-colors">Live Demo</a>
              </div>
            </div>

          </div>
        </section>

        {/* Experience & Certifications (Bento Style) */}
        <section id="experience" className="py-24 px-6 md:px-20 relative">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="glass-panel p-10 rounded-[2rem] border-t-4 border-t-[#00f3ff]">
              <h2 className="text-2xl font-black mb-8 text-white uppercase tracking-wider">Experience</h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#00f3ff] before:to-transparent">
                
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-4 border-[#030303] bg-[#00f3ff] absolute left-0 md:left-1/2 -translate-x-1/2 shadow-[0_0_15px_#00f3ff]"></div>
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-black/40 border border-white/5 ml-auto md:ml-0 md:mr-auto">
                    <h4 className="text-lg font-bold text-white">Public Relations Coordinator</h4>
                    <p className="text-gray-400 text-sm mt-1">Electronics & Computer Science Club</p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-4 border-[#030303] bg-[#bc13fe] absolute left-0 md:left-1/2 -translate-x-1/2 shadow-[0_0_15px_#bc13fe]"></div>
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-black/40 border border-white/5 ml-auto">
                    <h4 className="text-lg font-bold text-white">Technical Coordinator</h4>
                    <p className="text-gray-400 text-sm mt-1">Electronics & Computer Science Club</p>
                  </div>
                </div>

              </div>
            </div>
            
            <div className="glass-panel p-10 rounded-[2rem] border-t-4 border-t-[#bc13fe]">
              <h2 className="text-2xl font-black mb-8 text-white uppercase tracking-wider">Certifications</h2>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { name: 'Web Development', color: 'from-[#00f3ff] to-[#bc13fe]' },
                  { name: 'Machine Learning & Python', color: 'from-[#bc13fe] to-[#00f3ff]' },
                  { name: 'Cybersecurity', color: 'from-[#00f3ff] to-[#bc13fe]' },
                  { name: 'UI/UX Design (Figma)', color: 'from-[#bc13fe] to-[#00f3ff]' }
                ].map((cert, index) => (
                  <div key={index} className="group relative bg-black/40 p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all overflow-hidden flex items-center gap-4">
                    <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${cert.color}`}></div>
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                       <span className="text-xs text-white font-mono">0{index + 1}</span>
                    </div>
                    <span className="text-gray-200 font-medium">{cert.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Footer & Contact */}
        <footer className="border-t border-white/5 bg-[#030303] pt-32 pb-12 px-6 text-center relative overflow-hidden mt-20">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#bc13fe]/15 via-[#030303] to-transparent pointer-events-none"></div>
          
          <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white">
            Let's Work <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#bc13fe]">Together</span>
          </h2>
          
          <div className="glass-panel inline-block px-8 py-4 rounded-full mb-12 border-white/10 z-10 relative">
             <p className="text-lg text-gray-300 font-mono flex flex-col md:flex-row items-center gap-4 md:gap-8">
               <a href="mailto:buddhikasankalpa304@gmail.com" className="hover:text-[#00f3ff] transition-colors">buddhikasankalpa304@gmail.com</a>
               <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-white/20"></span>
               <a href="tel:0717309230" className="hover:text-[#bc13fe] transition-colors">0717309230</a>
             </p>
          </div>
          
          <div className="flex justify-center gap-6 mb-24 relative z-10">
            <a href="https://github.com/BuddhikaSankalpa" className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center hover:border-[#00f3ff]/50 hover:text-[#00f3ff] hover:-translate-y-2 transition-all text-xl font-black">GH</a>
            <a href="https://linkedin.com/in/buddhika-sankalpa-542a04311" className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center hover:border-[#bc13fe]/50 hover:text-[#bc13fe] hover:-translate-y-2 transition-all text-xl font-black">IN</a>
          </div>

          <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"></div>
          <p className="text-gray-600 text-xs font-mono tracking-widest uppercase">© 2026 BUDDHIKA SANKALPA. BUILT WITH REACT, THREE.JS & VITE.</p>
        </footer>

      </div>
    </div>
  );
}

export default App;