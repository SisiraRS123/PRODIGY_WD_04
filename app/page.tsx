import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Braces, CodeXml, Mail, MapPin } from 'lucide-react'

const skills = ['Java', 'Python', 'C', 'SQL', 'OOP', 'DSA', 'Machine Learning', 'Data Analytics', 'Image Processing', 'Artificial Intelligence']
const certifications = ['Internet of Things · 85%', 'Cloud Computing', 'Joy of Computing Using Python', 'Python for Data Science', 'Cisco CCNA: Introduction to Networks', 'IBM Generative AI', 'Microsoft Explore Gen AI', 'Skillrack SQL Basics']

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{index}</span><span>{children}</span><i /></div>
}

export default function Page() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Sisira R S home"><span className="brand-mark">S.</span><span>SISIRA R S <small>PORTFOLIO / 2025—26</small></span></a>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#journey">Journey</a><a href="#contact" className="nav-contact">Let&apos;s talk <ArrowUpRight size={14} /></a></nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE STUDENT · CHENNAI, INDIA</p>
          <h1>CS student.<br /><em>Curious</em><br />by design.</h1>
          <div className="hero-lower"><p>I&apos;m Sisira, a Computer Science student exploring software, AI, and data — learning by building useful things, one project at a time.</p><a className="circle-link" href="#work" aria-label="Explore selected work"><ArrowDown size={19} /></a></div>
          <div className="hero-index"><span>01 / 04</span><span>SCROLL TO EXPLORE</span><span>↓</span></div>
        </div>
        <div className="hero-art" aria-label="A snapshot of a computer science student's toolkit">
          <div className="code-window">
            <div className="code-titlebar"><span><i /><i /><i /></span><span>sisira / learning-lab.py</span><span>•••</span></div>
            <div className="code-body"><div className="line-numbers">01<br/>02<br/>03<br/>04<br/>05<br/>06</div><pre><span className="code-purple">class</span> <span className="code-cyan">CuriousMind</span>:
  <span className="code-purple">def</span> <span className="code-yellow">build</span>(self, idea):
    <span className="code-muted"># learn → experiment → improve</span>
    skills = [<span className="code-green">&quot;Java&quot;</span>, <span className="code-green">&quot;Python&quot;</span>]
    project = <span className="code-cyan">solve</span>(idea)
    <span className="code-purple">return</span> project</pre></div>
            <div className="code-status"><span><i /> READY TO LEARN</span><span>PYTHON 3.12</span></div>
          </div>
          <div className="tool-chip chip-java">JAVA <span>01</span></div>
          <div className="tool-chip chip-data">DATA + AI <span>02</span></div>
          <div className="hero-coordinate">FIG. 01 / STUDENT TOOLKIT</div>
          <div className="vertical-note">ALWAYS LEARNING · ALWAYS BUILDING</div>
        </div>
      </section>

      <div className="ticker" aria-label="Areas of focus"><div>SOFTWARE DEVELOPMENT <b>✳</b> MACHINE LEARNING <b>✳</b> DATA ANALYTICS <b>✳</b> HUMAN-CENTERED TECHNOLOGY <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b></div></div>

      <section className="work section-wrap" id="work">
        <SectionLabel index="01">SELECTED WORK / IN PROGRESS</SectionLabel>
        <div className="section-heading"><h2>Ideas, in<br /><em>the making.</em></h2><p>Exploring practical ways to make data and intelligent systems useful in the real world.</p></div>
        <article className="project project-featured">
          <div className="project-visual breast-visual"><div className="scan-ring ring-one"/><div className="scan-ring ring-two"/><div className="scan-core"><span>TEXTURE</span><span>ANALYSIS</span></div><div className="scan-coord">ULTRASOUND / 01<br/>FEATURE MAP</div><div className="scan-readout">SIGNAL<br/><strong>01.82</strong></div></div>
          <div className="project-info"><div className="project-meta"><span>01 — RESEARCH PROJECT</span><span>IN PROGRESS</span></div><h3>Breast fibroadenoma<br /><em>texture analysis</em></h3><p>An AI-based image processing study exploring ultrasound texture and stiffness patterns to support the analysis of breast fibroadenomas.</p><div className="tag-row"><span>AI / ML</span><span>IMAGE PROCESSING</span><span>FEATURE EXTRACTION</span></div><div className="project-footer"><span>DATA PREP → MODEL → TEST</span><ArrowDownRight size={20}/></div></div>
        </article>
        <article className="project project-secondary">
          <div className="project-visual irrigation-visual"><div className="irrigation-sun"/><div className="field-lines"><i/><i/><i/><i/><i/></div><div className="water-drop">WATER<br/>WISE</div><div className="irrigation-label">SMART IRRIGATION<br/>FIELD STUDY / 2025</div></div>
          <div className="project-info"><div className="project-meta"><span>02 — MINI PROJECT</span><span>EDUNET FOUNDATION</span></div><h3>Growing smarter,<br /><em>using less.</em></h3><p>A data-driven smart irrigation concept designed to support efficient water management and sustainable agriculture.</p><div className="tag-row"><span>DATA ANALYTICS</span><span>GREEN SKILLS</span><span>AGRI-TECH</span></div><div className="project-footer"><span>EFFICIENCY, BY DESIGN</span><ArrowDownRight size={20}/></div></div>
        </article>
      </section>

      <section className="about" id="about">
        <div className="section-wrap about-inner"><SectionLabel index="02">A LITTLE ABOUT ME</SectionLabel><div className="about-grid"><h2>Engineering<br />with a <em>point<br />of view.</em></h2><div className="about-copy"><p className="about-lead">I&apos;m a fourth-year Computer Science and Engineering student at Sri Sairam Institute of Technology, Chennai. I like understanding how things work — then building something useful from what I learn.</p><p>My experience spans software development, machine learning, artificial intelligence, data analytics, and image processing. From exploring regression models in Python to thinking about smarter water use, I&apos;m interested in technology that meets real-world needs with care and clarity.</p><p>Known for being analytical, adaptable, and collaborative, I bring curiosity to the details and a steady focus to the bigger picture. I&apos;m working toward a career as a software engineer.</p><a className="text-link" href="#contact">A little more about me <ArrowUpRight size={15}/></a></div></div>
          <div className="skill-band"><div className="skill-title"><Braces size={22}/><span>TOOLS<br />IN MY TOOLKIT</span></div><div className="skills">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
        </div>
      </section>

      <section className="journey section-wrap" id="journey"><SectionLabel index="03">THE PATH SO FAR</SectionLabel><div className="section-heading journey-heading"><h2>Learning by<br /><em>doing.</em></h2><p>A foundation built in the classroom, strengthened through hands-on experience.</p></div><div className="timeline">
        <article className="timeline-item"><div className="timeline-date">JUL — AUG 2025<span>ONLINE</span></div><div className="timeline-main"><span className="timeline-type">INTERNSHIP / AI & DATA ANALYTICS</span><h3>Edunet Foundation</h3><p>Explored artificial intelligence and data analytics with a focus on Green Skills; developed a mini project on smart irrigation and efficient water management.</p></div><div className="timeline-index">02</div></article>
        <article className="timeline-item"><div className="timeline-date">JAN 2025<span>3 WEEKS · OFFLINE</span></div><div className="timeline-main"><span className="timeline-type">INTERNSHIP / MACHINE LEARNING</span><h3>Keltron</h3><p>Hands-on machine learning with Python, NumPy, and Pandas, applying linear, multiple, and polynomial regression, KNN, and Naive Bayes.</p></div><div className="timeline-index">01</div></article>
        <article className="timeline-item"><div className="timeline-date">2023 — 2027<span>CHENNAI, INDIA</span></div><div className="timeline-main"><span className="timeline-type">B.E. / COMPUTER SCIENCE & ENGINEERING</span><h3>Sri Sairam Institute of Technology</h3><p>Building a strong foundation in computer science, software development, and problem-solving.</p></div><div className="timeline-index">ED</div></article>
        <article className="timeline-item"><div className="timeline-date">2020 — 2023<span>KANNIYAKUMARI, INDIA</span></div><div className="timeline-main"><span className="timeline-type">SCHOOL / ACADEMIC FOUNDATION</span><h3>100% in 10th · 89.83% in 12th</h3><p>Devakala Nilayam Matric Hr. Sec. School and Government Higher Secondary School, Palukal.</p></div><div className="timeline-index">HS</div></article>
      </div>
        <div className="certs"><h3>CERTIFICATES & CURIOSITIES</h3><div className="cert-list">{certifications.map((cert) => <span key={cert}>{cert}<ArrowUpRight size={12}/></span>)}</div></div>
      </section>

      <footer className="contact" id="contact"><div className="contact-wrap"><SectionLabel index="04">THE NEXT CHAPTER</SectionLabel><div className="contact-content"><div><p className="eyebrow">OPEN TO OPPORTUNITIES · SOFTWARE ENGINEERING</p><h2>Let&apos;s make<br /><em>good things.</em></h2></div><a className="email-link" href="mailto:sisirars123@gmail.com"><span>sisirars123@gmail.com</span><ArrowUpRight size={20}/></a></div><div className="contact-bottom"><div className="contact-location"><MapPin size={15}/> KANNIYAKUMARI, INDIA <span>·</span> CHENNAI, INDIA</div><div className="social-links"><a href="https://www.linkedin.com/in/sisirars123" target="_blank" rel="noreferrer"><ArrowUpRight size={15}/> LINKEDIN <ArrowUpRight size={12}/></a><a href="https://github.com/SisiraRS123" target="_blank" rel="noreferrer"><CodeXml size={15}/> GITHUB <ArrowUpRight size={12}/></a></div><span className="copyright">© SISIRA R S · 2025—26</span></div></div><a className="back-top" href="#home" aria-label="Back to top"><ArrowRight size={17}/></a></footer>
    </main>
  )
}
