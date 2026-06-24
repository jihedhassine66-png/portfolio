import StarBackground from './components/StarBackground';

const SkillItem = ({ title, level }: { title: string, level: string }) => (
  <div className='flex items-start gap-3'>
    <svg className='mt-1 shrink-0' xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#35E1A1"><path d="m344-60-76-128-144-32 14-148-98-112 98-112-14-148 144-32 76-128 136 58 136-58 76 128 144 32-14 148 98 112-98 112 14 148-144 32-76 128-136-58-136 58Zm34-102 102-44 104 44 56-96 110-26-10-112 74-84-74-86 10-112-110-24-58-96-102 44-104-44-56 96-110 24 10 112-74 86 74 84-10 114 110 24 58 96Zm102-318Zm-42 142 226-226-56-58-170 170-86-84-56 56 142 142Z"/></svg>
    <div>
      <p className='text-gray-200 font-medium text-sm lg:text-base leading-tight'>{title}</p>
      <p className='text-gray-400 text-xs lg:text-sm mt-0.5'>{level}</p>
    </div>
  </div>
);
const ProjectItem = ({ title, description, tags, image }: { title: string, description: string, tags: string[], image: string }) => (
  <div className='flex flex-col md:flex-row items-center gap-12 w-full max-w-6xl mx-auto mb-24'>
    <div className='flex-1 w-full'>
      <div className='rounded-xl overflow-hidden border border-white/5 shadow-[0_0_30px_rgba(53,225,161,0.05)] bg-[#020f17]/40 flex items-center justify-center p-2'>
        <img src={image} alt={title} className='w-full h-auto rounded-lg object-cover' />
      </div>
    </div>
    <div className='flex-1 flex flex-col items-start'>
      <h3 className='text-[28px] font-bold text-gray-100 mb-4 tracking-wide'>{title}</h3>
      <p className='text-gray-400 text-[17px] mb-8 leading-relaxed max-w-xl'>
        {description}
      </p>
      <div className='flex flex-wrap gap-2.5'>
        {tags.map((tag, i) => (
          <span key={i} className='bg-white/5 border border-white/10 px-3.5 py-1.5 rounded text-sm text-gray-300 font-medium hover:bg-white/10 transition-colors cursor-default'>
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);
export default function Home() {
  return (
    <main>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -50, pointerEvents: 'none' }}>
        <StarBackground />
      </div>
      <div className="top-0 left-0  z-50">
        <div className="relative  p-6 text-[#636363]">
          <div className="flex flex-row items-center justify-between">
            <a href="#" className=" font-bold font-mono ml-20 hover:text-gray-300 transition-colors">The "Modern Engineer" Vibe</a>
            <div className="flex flex-row gap-16 mr-50">
              <a href="#about" className="hover:text-gray-300 transition-colors">About</a>
              <a href="#skills" className="hover:text-gray-300 transition-colors">Skills</a>
              <a href="#projects" className="hover:text-gray-300 transition-colors">Projects</a>
              <a href="#contact" className="hover:text-gray-300 transition-colors">Contact</a>
            </div>

          </div>
        </div>
        
        <div className=' flex flex-col items-start justify-center  px-6 py-12 ml-40 mt-32' >
          <h1 id='' className="bg-linear-to-r from-[#51AEE7] to-[#35E1A1] inline-block text-transparent bg-clip-text font-sans font-bold text-8xl" >
            Jihed  Hassine
          </h1><br />
          <p className="text-gray-400 text-lg mt-6 max-w-2xl" >
            I’m a curious and motivated computer science student currently in my first year. 
            Over the course of my studies and self-driven projects, 
            I’ve built hands-on experience with technologies like React, NextJS, MySQL, Typescript ,MongoDB, Java, Python and c/c++. 
            I enjoy working in collaborative environments where I can both learn from others and share my own ideas. Beyond academics,
            I spend time exploring new technologies, building side projects, and joining hackathons to challenge myself and expand my perspective.
          </p>
          <h2 className="bg-linear-to-r from-[#c38062] to-[#e3b16f] inline-block text-transparent bg-clip-text font-bold  text-2sm font-mono text-sm mt-4" >
            — Computer Science Student - ISSAT Sousse 
          </h2>        
          <div className="mt-8 flex gap-4" >
            <button  className='bg-linear-to-r from-[#c38062] to-[#e3b16f] text-white font-medium px-6 py-3 rounded-lg hover:opacity-90 transition-opacity'><a href="#projects">Explore my work →</a></button>
            <button className='bg-transparent border border-[#c38062] text-white font-medium px-6 py-3 rounded-lg hover:bg-[#C48D73]/10 transition-colors'><a href="#contact">start a conversation ※</a></button>
          </div>
        </div>  
{/* skills Section */}
        <div className='mt-25 flex flex-col items-start justify-center  px-6 py-12 ' >
          <div className='text-center w-full'>
            <h2 id="skills" className='bg-linear-to-r from-[#51AEE7] to-[#35E1A1] inline-block text-transparent bg-clip-text font-montserrat font-bold text-5xl'>My Skills</h2>          
          </div>

          <div className='mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-8 max-w-7xl mx-auto'>
            <div className='rounded-2xl border border-white/10 bg-[#020f17]/40 shadow-[0_0_40px_rgba(53,225,161,0.05)] backdrop-blur-md p-8 hover:bg-[#020f17]/60 transition-colors'>
              <h3 className='text-center text-gray-200 text-xl font-semibold mb-8 tracking-wide'>UI/UX</h3>
              <div className='grid grid-cols-2 gap-y-8 gap-x-4'>
                <SkillItem title="Adobe Photoshop" level="Intermediate" />
                <SkillItem title="Figma" level="Experienced" />
                <SkillItem title="Adobe XD" level="Intermediate" />
                <SkillItem title="Sketch" level="Intermediate" />
              </div>
            </div>

            <div className='rounded-2xl border border-white/10 bg-[#020f17]/40 shadow-[0_0_40px_rgba(53,225,161,0.05)] backdrop-blur-md p-8 hover:bg-[#020f17]/60 transition-colors'>
              <h3 className='text-center text-gray-200 text-xl font-semibold mb-8 tracking-wide'>Frontend Development</h3>
              <div className='grid grid-cols-2 gap-y-8 gap-x-4'>
                <SkillItem title="HTML" level="Experienced" />
                <SkillItem title="CSS" level="Experienced" />
                <SkillItem title="JavaScript" level="Experienced" />
                <SkillItem title="Tailwind CSS" level="Intermediate" />
                <SkillItem title="Bootstrap" level="Intermediate" />
                <SkillItem title="React" level="Experienced" />
                <SkillItem title="NextJS" level="Intermediate" />
                <SkillItem title="TypeScript" level="Intermediate" />
                <SkillItem title="Redux" level="Intermediate" />
              </div>
            </div>

            <div className='rounded-2xl border border-white/10 bg-[#020f17]/40 shadow-[0_0_40px_rgba(53,225,161,0.05)] backdrop-blur-md p-8 hover:bg-[#020f17]/60 transition-colors'>
              <h3 className='text-center text-gray-200 text-xl font-semibold mb-8 tracking-wide'>Backend Development</h3>
              <div className='grid grid-cols-2 gap-y-8 gap-x-4'>
                <SkillItem title="Node.js" level="Intermediate" />
                <SkillItem title="Express.js" level="Intermediate" />
                <SkillItem title="MongoDB" level="Intermediate" />
                <SkillItem title="MySQL" level="Intermediate" />
                <SkillItem title="Java" level="Intermediate" />
                <SkillItem title="Python" level="Intermediate" />
                <SkillItem title="C/C++" level="Intermediate" />
              </div>
            </div>
          </div>
        </div> 
{/* Projects Section */}
        <div className='mt-24 flex flex-col items-center justify-center px-6 py-12'>
          <div className='text-center w-full mb-24'>
            <h2 id="projects" className='bg-linear-to-r from-[#51AEE7] to-[#35E1A1] inline-block text-transparent bg-clip-text font-montserrat font-bold text-5xl'>Projects</h2>          
          </div>
          <div className='w-full'>
            <ProjectItem 
              title="MOVIE APP (Film Rental Website)"
              description="A dynamic website that allows users to browse and rent films online.  film catalog features."
              tags={["React", "typescript", "bootstrap"]}
              image="/movieapp.png"
            />
            <ProjectItem 
              title="Four in a Row"
              description="This 4 in a Row (Connect Four)  is a modern web application, responsive recreation of the classic board game built using the Next.js framework. "
              tags={[ "Next.js"]}
              image="/4inrow.png"
            />            
          </div>
        </div>
                {/* Contact Section */}
        <div id="contact" className='mt-24 mb-32 flex flex-col items-center justify-center px-6 py-12 max-w-7xl mx-auto'>
          <div className='w-full grid grid-cols-1 lg:grid-cols-3 gap-8'>
            {/* Left side: Contact Info Cards */}
            <div className='flex flex-col gap-6 lg:col-span-1'>
              <div className='rounded-2xl border border-white/10 bg-[#020f17]/40 shadow-[0_0_40px_rgba(53,225,161,0.02)] backdrop-blur-md p-8 flex flex-col items-center justify-center text-center hover:bg-[#020f17]/60 transition-colors'>
                <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#35E1A1" className="mb-4 opacity-90"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z"/></svg>
                <p className='text-gray-400 text-sm mb-2'>Email</p>
                <p className='text-gray-200 font-medium'>jihedhassine66@gmail.com</p>
              </div>

              <div className='rounded-2xl border border-white/10 bg-[#020f17]/40 shadow-[0_0_40px_rgba(53,225,161,0.02)] backdrop-blur-md p-8 flex flex-col items-center justify-center text-center hover:bg-[#020f17]/60 transition-colors'>
                <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#35E1A1" className="mb-4 opacity-90"><path d="M798-120q-125 0-247-54.5T329-329Q229-429 174.5-551T120-798q0-18 12-30t30-12h162q14 0 25 9.5t13 22.5l26 140q2 16-1 27t-11 19l-97 98q20 37 47.5 71.5T387-386q31 31 65 57.5t72 48.5l94-94q9-9 23.5-13.5T670-390l138 28q14 4 23 14.5t9 23.5v162q0 18-12 30t-30 12ZM241-600l66-66-17-94h-89q5 41 14 81t26 79Zm358 358q39 17 79.5 27t81.5 13v-88l-94-19-67 67ZM241-600Zm358 358Z"/></svg>
                <p className='text-gray-400 text-sm mb-2'>Phone Number</p>
                <p className='text-gray-200 font-medium'>+216 27 882 133</p>
              </div>

              <div className='rounded-2xl border border-white/10 bg-[#020f17]/40 shadow-[0_0_40px_rgba(53,225,161,0.02)] backdrop-blur-md p-8 flex flex-col items-center justify-center text-center hover:bg-[#020f17]/60 transition-colors'>
                <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#35E1A1" className="mb-4 opacity-90"><path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 294q122-112 181-203.5T720-552q0-109-75.5-184.5T480-812q-89 0-164.5 75.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z"/></svg>
                <p className='text-gray-400 text-sm mb-2'>Address</p>
                <p className='text-gray-200 font-medium'>Sousse, Tunisia</p>
              </div>
            </div>

            {/* Right side: Contact Form */}
            <div className='lg:col-span-2 rounded-2xl border border-white/10 bg-[#020f17]/40 shadow-[0_0_40px_rgba(53,225,161,0.05)] backdrop-blur-md p-10 flex flex-col justify-center'>
              <h2 className='text-4xl font-bold bg-linear-to-r from-[#51AEE7] to-[#35E1A1] inline-block text-transparent bg-clip-text mb-4'>Join forces with me!</h2>
              <p className='text-gray-400 mb-10 max-w-xl leading-relaxed'>I build with precision and passion, creating web projects that stand out. It's as straightforward as that!</p>

              <form className='flex flex-col gap-6'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                  <div className='flex flex-col'>
                    <input type='text' placeholder='First name' className='bg-transparent border border-white/10 rounded-lg px-4 py-3.5 text-gray-200 focus:outline-hidden focus:border-[#35E1A1] transition-colors placeholder:text-gray-600' />
                  </div>
                  <div className='flex flex-col'>
                    <input type='text' placeholder='Last name' className='bg-transparent border border-white/10 rounded-lg px-4 py-3.5 text-gray-200 focus:outline-hidden focus:border-[#35E1A1] transition-colors placeholder:text-gray-600' />
                  </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                  <div className='flex flex-col'>
                    <input type='email' placeholder='Email address' className='bg-transparent border border-white/10 rounded-lg px-4 py-3.5 text-gray-200 focus:outline-hidden focus:border-[#35E1A1] transition-colors placeholder:text-gray-600' />
                  </div>
                  <div className='flex flex-col'>
                    <input type='tel' placeholder='Phone number' className='bg-transparent border border-white/10 rounded-lg px-4 py-3.5 text-gray-200 focus:outline-hidden focus:border-[#35E1A1] transition-colors placeholder:text-gray-600' />
                  </div>
                </div>

                <div className='flex flex-col'>
                  <textarea placeholder='Message' rows={5} className='bg-transparent border border-white/10 rounded-lg px-4 py-3.5 text-gray-200 focus:outline-hidden focus:border-[#35E1A1] transition-colors resize-none placeholder:text-gray-600'></textarea>
                </div>

                <div className='mt-2'>
                  <button type='button' className='bg-linear-to-r from-[#51AEE7] to-[#35E1A1] text-[#020f17] font-bold text-lg px-10 py-4 rounded-lg hover:opacity-90 transition-opacity w-full sm:w-auto '>
                    <a href="#">Send Now</a>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}