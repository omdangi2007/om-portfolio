import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion'
import {
  Award,
  BadgeCheck,
  Brain,
  ChevronRight,
  Code2,
  Copy,
  Database,
  ExternalLink,
  GitBranch,
  Mail,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import avatar from './assets/om-vasudeo-dangi.jpg'

const navItems = ['About', 'Skills', 'Projects', 'Achievements', 'Contact']
const roles = [
  'AI/ML Engineer',
  'Open Source Contributor',
  'Software Developer',
  'Problem Solver',
  'Machine Learning Enthusiast',
]

const skills = [
  {
    title: 'Programming Languages',
    icon: Code2,
    items: ['Python', 'Java', 'C++'],
    progress: 91,
  },
  {
    title: 'Artificial Intelligence',
    icon: Brain,
    items: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Generative AI'],
    progress: 88,
  },
  {
    title: 'Data Science',
    icon: Database,
    items: ['Pandas', 'NumPy', 'SQL', 'Tableau', 'Power BI', 'Matplotlib'],
    progress: 86,
  },
  {
    title: 'Frameworks & Tools',
    icon: Network,
    items: ['Scikit-Learn', 'TensorFlow', 'PyTorch', 'Git', 'GitHub'],
    progress: 84,
  },
]

const projects = [
  {
    number: '01',
    title: 'Spam Email Classifier',
    stack: ['Python', 'Scikit-Learn', 'NLP', 'TF-IDF'],
    description:
      'Built a binary email classification system to distinguish spam from legitimate emails using NLP preprocessing techniques. Implemented and benchmarked Random Forest and Naive Bayes models while comparing accuracy, precision, and recall metrics.',
  },
  {
    number: '02',
    title: 'Myopia Detection using ResNet50',
    stack: ['Python', 'Deep Learning', 'ResNet50', 'Transfer Learning'],
    description:
      'Developed a deep learning-based eye disease detection system to classify whether a person has myopia. Leveraged ResNet50 transfer learning and image augmentation to improve generalization on medical imaging data.',
  },
  {
    number: '03',
    title: 'Kidney Stone Disease Prediction & Classification',
    stack: ['Python', 'Machine Learning', 'Healthcare AI'],
    description:
      'Built a predictive healthcare AI system capable of identifying and classifying kidney stone disease using preprocessing, feature engineering, model evaluation, and accuracy-focused optimization.',
  },
  {
    number: '04',
    title: 'Exam Cheating Detection System',
    stack: ['Computer Vision', 'Deep Learning', 'SNN'],
    description:
      'Developed an intelligent exam proctoring system for suspicious behavior detection using computer vision and neural network techniques to improve online examination integrity.',
  },
]

const achievements = [
  ['AI Software Development Intern', 'EduPlusCampus', 'UDNAV Software Services Pvt. Ltd.'],
  ['Contributor', 'Social Summer of Code (SSoC)', 'Open source program'],
  ['Contributor', 'GirlScript Summer of Code (GSSoC)', 'Open source program'],
  ['Machine Learning Head', 'Astra Club', 'Vishwakarma University'],
  ['Core Member', 'Google ELP Circle Pune', 'Leadership community'],
]

const certifications = [
  ['Oracle', 'Java Fundamentals Certification'],
  ['IBM', 'Gen AI Essentials: Using LLMs to Work with Data'],
  ['Accenture', 'Data Processing and Visualization'],
  ['Udemy', 'Python for Machine Learning and Data Science'],
]

const stats: Array<[string, string, LucideIcon]> = [
  ['Projects Built', '04+', Rocket],
  ['Open Source Contributions', '02+', GitBranch],
  ['Certifications Earned', '04', Award],
  ['Leadership Roles', '03', Users],
]

const contacts: Array<[string, string, string, LucideIcon]> = [
  ['Email', 'omvdangi2525@gmail.com', 'mailto:omvdangi2525@gmail.com', Mail],
  ['LinkedIn', 'linkedin.com/in/omdangi250107', 'https://www.linkedin.com/in/omdangi250107', Network],
  ['GitHub', 'github.com/omdangi2007', 'https://github.com/omdangi2007', GitBranch],
]

function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: -999, y: -999 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const nodes = Array.from({ length: 72 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045,
      r: Math.random() * 2 + 1,
    }))

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio
      canvas.height = window.innerHeight * window.devicePixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
    }

    const onMouseMove = (event: MouseEvent) => {
      mouse.current = { x: event.clientX, y: event.clientY }
    }

    let frame = 0
    const render = () => {
      frame = requestAnimationFrame(render)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.fillStyle = 'rgba(12, 12, 12, 0.32)'
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight)

      nodes.forEach((node) => {
        node.x += node.vx
        node.y += node.vy
        if (node.x < 0 || node.x > 1) node.vx *= -1
        if (node.y < 0 || node.y > 1) node.vy *= -1
      })

      nodes.forEach((a, index) => {
        const ax = a.x * window.innerWidth
        const ay = a.y * window.innerHeight
        nodes.slice(index + 1).forEach((b) => {
          const bx = b.x * window.innerWidth
          const by = b.y * window.innerHeight
          const distance = Math.hypot(ax - bx, ay - by)
          if (distance < 150) {
            ctx.strokeStyle = `rgba(122, 215, 255, ${0.16 - distance / 1150})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.stroke()
          }
        })

        const cursorDistance = Math.hypot(ax - mouse.current.x, ay - mouse.current.y)
        const glow = cursorDistance < 190 ? 1 : 0
        ctx.fillStyle = glow ? 'rgba(198, 216, 255, 0.96)' : 'rgba(122, 215, 255, 0.5)'
        ctx.shadowBlur = glow ? 24 : 10
        ctx.shadowColor = glow ? '#C6D8FF' : '#7AD7FF'
        ctx.beginPath()
        ctx.arc(ax, ay, a.r + glow * 2, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      })
    }

    resize()
    render()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="neural-canvas" aria-hidden="true" />
}

function useTyping(words: string[]) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index]
    const delay = deleting ? 42 : 78
    const timeout = window.setTimeout(() => {
      if (!deleting && text === current) {
        window.setTimeout(() => setDeleting(true), 900)
        return
      }
      if (deleting && text === '') {
        setDeleting(false)
        setIndex((value) => (value + 1) % words.length)
        return
      }
      setText(current.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [deleting, index, text, words])

  return text
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </motion.div>
  )
}

function App() {
  const typed = useTyping(roles)
  const { scrollYProgress } = useScroll()
  const progressScale = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const [copied, setCopied] = useState('')

  const handleMouseMove = (event: React.MouseEvent) => {
    mouseX.set(event.clientX)
    mouseY.set(event.clientY)
  }

  const copyText = async (label: string, value: string) => {
    await navigator.clipboard.writeText(value)
    setCopied(label)
    window.setTimeout(() => setCopied(''), 1300)
  }

  return (
    <main onMouseMove={handleMouseMove}>
      <NeuralBackground />
      <motion.div className="scroll-progress" style={{ width: progressScale }} />
      <motion.div className="cursor-glow" style={{ x: mouseX, y: mouseY }} />
      <div className="blob blob-blue" />
      <div className="blob blob-violet" />

      <nav className="nav">
        <a href="#hero" className="brand" aria-label="Om Vasudeo Dangi home">
          <span>OM</span>
          <strong>AI Engineer</strong>
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </div>
      </nav>

      <section id="hero" className="hero section-shell">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="eyebrow">AI/ML Engineer | Open Source Contributor | Software Developer</p>
          <h1>OM VASUDEO DANGI</h1>
          <div className="typing-line">
            <Sparkles size={18} />
            <span>{typed}</span>
            <i />
          </div>
          <p className="hero-tagline">Building Intelligent Systems with AI and Software Engineering</p>
          <p className="hero-description">
            AIML Engineer passionate about building intelligent systems, solving real-world problems,
            and creating impactful technology through Artificial Intelligence, Machine Learning, and
            Software Engineering.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              View Projects <ChevronRight size={18} />
            </a>
            <a className="button secondary" href="#contact">
              Contact Me <Mail size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          whileHover={{ scale: 1.025, rotateX: 3, rotateY: -4 }}
        >
          <div className="orbit orbit-a">
            {['AI', 'ML', 'CV', 'NLP'].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="orbit orbit-b">
            {['Py', 'Git', 'SQL', 'DL'].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <img src={avatar} alt="Om Vasudeo Dangi" />
          <div className="visual-card">
            <ShieldCheck size={18} />
            <span>Intelligent Systems</span>
          </div>
        </motion.div>
      </section>

      <section className="stats-strip section-shell" aria-label="Portfolio statistics">
        {stats.map(([label, value, Icon]) => (
          <motion.div
            className="stat-card"
            key={label as string}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Icon size={22} />
            <strong>{value as string}</strong>
            <span>{label as string}</span>
          </motion.div>
        ))}
      </section>

      <section id="about" className="section-shell content-section about-grid">
        <SectionHeading eyebrow="01 / Identity" title="About Me" />
        <motion.div
          className="glass-panel about-copy"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <p>
            {'I am an AIML Engineer at Vishwakarma University with a strong interest in Machine Learning, Deep Learning, Data Science, Computer Vision, NLP, Generative AI, Cloud Computing, Open Source Development, and Problem Solving.'
              .split('')
              .map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.004 }}
                >
                  {char}
                </motion.span>
              ))}
          </p>
          <p>
            I believe in learning by building. Instead of limiting myself to theory, I focus on
            applying concepts through projects, experimentation, and real-world problem solving,
            helping me grow as both an engineer and an innovator.
          </p>
        </motion.div>
        <motion.div className="ai-diagram" animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity }}>
          <span />
          <span />
          <span />
          <span />
          <div>AI</div>
        </motion.div>
      </section>

      <section id="skills" className="section-shell content-section">
        <SectionHeading eyebrow="02 / Capabilities" title="Skills & Expertise" />
        <div className="skills-grid">
          {skills.map(({ title, icon: Icon, items, progress }, index) => (
            <motion.article
              className="skill-card"
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8, rotateX: 3, rotateY: -3 }}
            >
              <div className="card-top">
                <Icon size={24} />
                <h3>{title}</h3>
              </div>
              <div className="skill-tags">
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="progress-track">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.1 }}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="projects" className="section-shell content-section">
        <SectionHeading eyebrow="03 / Build Log" title="Featured Projects" />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08 }}
            >
              <span className="project-number">PROJECT {project.number}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="skill-tags">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="project-actions">
                <a href="https://github.com/omdangi2007" target="_blank" rel="noreferrer">
                  <GitBranch size={17} /> GitHub
                </a>
                <a href="#contact">
                  <ExternalLink size={17} /> Live Project
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="achievements" className="section-shell content-section">
        <SectionHeading eyebrow="04 / Milestones" title="Achievements" />
        <div className="timeline">
          {achievements.map(([title, organization, context], index) => (
            <motion.article
              className="timeline-card"
              key={`${title}-${organization}`}
              initial={{ opacity: 0, x: index % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="milestone" />
              <Trophy size={20} />
              <h3>{title}</h3>
              <strong>{organization}</strong>
              <p>{context}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-shell content-section">
        <SectionHeading eyebrow="05 / Proof" title="Certifications" />
        <div className="cert-grid">
          {certifications.map(([issuer, title], index) => (
            <motion.article
              className="cert-card"
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -8 }}
            >
              <BadgeCheck size={24} />
              <span>{issuer}</span>
              <h3>{title}</h3>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-shell github-section">
        <div>
          <SectionHeading eyebrow="06 / GitHub Signal" title="Open Source Integration" />
          <p>
            GitHub profile connected for recruiters and open source organizations reviewing project
            activity, repositories, and contribution history.
          </p>
        </div>
        <a className="github-profile" href="https://github.com/omdangi2007" target="_blank" rel="noreferrer">
          <GitBranch size={30} />
          <span>@omdangi2007</span>
          <ExternalLink size={18} />
        </a>
      </section>

      <section id="contact" className="section-shell content-section">
        <SectionHeading eyebrow="07 / Contact" title="Let's Connect" />
        <div className="contact-grid">
          {contacts.map(([label, value, href, Icon]) => (
            <motion.article className="contact-card" key={label} whileHover={{ y: -8 }}>
              <Icon size={25} />
              <span>{label}</span>
              <a href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer">
                {value}
              </a>
              <button type="button" onClick={() => copyText(label, value)}>
                <Copy size={16} /> {copied === label ? 'Copied' : 'Copy'}
              </button>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
