import React, { useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Github,
  Linkedin,
  Mail,
  Phone,
  Menu,
  X,
  Code2,
  Sparkles,
  ExternalLink,
  RotateCcw,
  GraduationCap
} from "lucide-react";

import Scene from "./Scene.jsx";

const projects = [
  {
    number: "01",
    title: "Spotify Clone",
    subtitle: "Microservices Architecture",
    type: "FULL-STACK APPLICATION",
    year: "2026",
    description:
      "A full-stack music streaming platform built using Microservices Architecture. Independent services handle authentication, playlists, and media streaming through RESTful APIs. PostgreSQL, MongoDB, and Redis provide multi-database integration and caching.",
    stack: [
      "React.js",
      "Microservices",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Redis"
    ],
    accent: "lavender",
    mark: "♫",
    link: "https://github.com/"
  },
  {
    number: "02",
    title: "JustIndia",
    subtitle: "Android Application",
    type: "ANDROID DEVELOPMENT",
    year: "2026",
    description:
      "A native Android application developed with Jetpack Compose. Implemented MVVM Architecture, Repository Pattern, and LiveData to separate business logic from UI elements and improve state management.",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Repository Pattern",
      "LiveData"
    ],
    accent: "peach",
    mark: "J",
    link: "https://github.com/"
  },
  {
    number: "03",
    title: "Dual-Level Security",
    subtitle: "Information Security System",
    type: "CYBERSECURITY / PYTHON",
    year: "2026",
    description:
      "A two-step data security framework combining AES Encryption and Least Significant Bit (LSB) Image Steganography. Built image processing and data encoding routines using Python, OpenCV, and NumPy.",
    stack: [
      "Python",
      "AES Encryption",
      "LSB Steganography",
      "OpenCV",
      "NumPy"
    ],
    accent: "blue",
    mark: "⌑",
    link: "https://github.com/"
  }
];

const skills = [
  {
    group: "LANGUAGES & CORE",
    items: ["C", "Python", "JavaScript", "SQL", "DSA", "OOPS"]
  },
  {
    group: "FRAMEWORKS & TECHNOLOGIES",
    items: ["React.js", "Jetpack Compose"]
  },
  {
    group: "DATABASES",
    items: ["PostgreSQL", "MongoDB", "Redis"]
  },
  {
    group: "DEVELOPER TOOLS",
    items: ["Git", "Postman", "Android Studio", "VS Code", "Figma"]
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [rewinding, setRewinding] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const email = "imanishkumarjha160@gmail.com";
  const phone = "+91-6203808151";

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setActiveProject(null);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const rewind = () => {
    setRewinding(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    window.setTimeout(() => setRewinding(false), 1500);
  };

  return (
    <div className={`site-shell ${rewinding ? "is-rewinding" : ""}`}>
      <div className="film-grain" />

      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">M.</span>
          <span className="brand-copy">
            MANISH KUMAR JHA <i>— SOFTWARE DEVELOPER</i>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#story" onClick={closeMenu}>ABOUT</a>
          <a href="#skills" onClick={closeMenu}>SKILLS</a>
          <a href="#work" onClick={closeMenu}>PROJECTS</a>
          <a href="#education" onClick={closeMenu}>EDUCATION</a>
          <a href="#contact" onClick={closeMenu}>CONTACT</a>
        </nav>

        <div className="topbar-right">
          <span className="availability">
            <span /> OPEN TO OPPORTUNITIES
          </span>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}

        <section className="hero" id="home">
          <Scene reducedMotion={reducedMotion} />

          <div className="hero-vignette" />

          <div className="hero-topline">
            <span>KOLKATA · WEST BENGAL · INDIA</span>
            <span>PORTFOLIO / 2026</span>
          </div>

          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              COMPUTER SCIENCE & DESIGN
              <span className="eyebrow-line" />
            </div>

            <h1>
              Hello,
              <br />
              I'm <em>Manish.</em>
            </h1>

            <p className="hero-subtitle">
              A developer's journey, told one project at a time.
            </p>

            <div className="hero-actions">
              <a className="button button-light" href="#story">
                EXPLORE MY WORLD <ArrowDown size={15} />
              </a>

              <button
                className="sound-toggle"
                onClick={() => setReducedMotion(!reducedMotion)}
                title="Toggle motion effects"
              >
                <span className="sound-bars">
                  <i /><i /><i /><i />
                </span>
                {reducedMotion ? "MOTION OFF" : "MOTION ON"}
              </button>
            </div>
          </div>

          <div className="hero-caption">
            <Camera size={14} />
            FIG. 001 — A JOURNEY THROUGH CODE & CREATIVITY
          </div>

          <div className="hero-scroll">
            <span>SCROLL TO EXPLORE</span>
            <div />
          </div>

          <div className="butterfly-note">
            ✳ <span>stay curious, keep building</span>
          </div>
        </section>

        {/* ABOUT */}

        <section className="intro section-pad" id="story">
          <div className="section-index">
            <span>01</span>
            <span>ABOUT ME</span>
          </div>

          <div className="intro-grid">
            <div className="photo-stack">
              <div className="photo-frame">
                <div className="portrait-placeholder">
                  <div className="portrait-sun" />
                  <div className="portrait-horizon" />
                  <div className="portrait-silhouette">
                    <span />
                  </div>

                  <span className="portrait-stamp">
                    MANISH
                    <br />
                    KUMAR JHA
                  </span>
                </div>

                <div className="photo-meta">
                  <span>KOLKATA, WEST BENGAL</span>
                  <span>2026</span>
                </div>
              </div>

              <div className="tape tape-one" />

              <div className="handwritten">
                keep creating <span>♡</span>
              </div>
            </div>

            <div className="intro-copy">
              <p className="kicker">A LITTLE ABOUT ME</p>

              <h2>
                Curious mind.
                <br />
                <em>Builder's heart.</em>
              </h2>

              <p className="lead">
                Hey, I'm <strong>Manish Kumar Jha</strong>, a
                Computer Science & Design graduate with a B.Tech
                degree from Dr. B.C. Roy Engineering College.
              </p>

              <p className="body-copy">
  I'm a Computer Science & Design graduate passionate about
  software development, problem-solving, and building
  creative digital experiences.
</p>

<p className="body-copy">
  I work with technologies like C, JavaScript, React, Python,
  and databases to build web and Android applications.
  I enjoy turning ideas into practical, user-focused solutions.
</p>

              <div className="intro-signoff">
                “Build with purpose. Learn without limits.”
              </div>

              <div className="intro-links">
                <a href="#work">
                  VIEW MY PROJECTS <ArrowUpRight size={14} />
                </a>

                <span className="tiny-divider" />

                <a href="#contact">
                  CONTACT ME <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section className="skills-section section-pad" id="skills">
          <div className="section-index">
            <span>02</span>
            <span>TECHNICAL SKILLS</span>
          </div>

          <div className="skills-heading">
            <div>
              <p className="kicker">MY TECHNICAL TOOLKIT</p>
              <h2>
                Skills I've <em>built.</em>
              </h2>
            </div>

            <p className="skills-aside">
              A collection of programming languages, frameworks,
              databases, and tools I've worked with.
            </p>
          </div>

          <div className="skills-layout">
            <div className="skills-visual">
              <div className="orbit orbit-a" />
              <div className="orbit orbit-b" />

              <div className="orbit-center">
                <Code2 size={34} strokeWidth={1.2} />
                <span>
                  COMPUTER
                  <br />
                  SCIENCE
                  <br />
                  & DESIGN
                </span>
              </div>

              <span className="orbit-label label-one">LOGIC</span>
              <span className="orbit-label label-two">CREATIVITY</span>
              <span className="orbit-label label-three">CODE</span>
              <span className="orbit-star">✳</span>
            </div>

            <div className="skill-groups">
              {skills.map((group, i) => (
                <div className="skill-group" key={group.group}>
                  <div className="skill-group-head">
                    <span>0{i + 1}</span>
                    <h3>{group.group}</h3>
                    <span className="skill-count">
                      {String(group.items.length).padStart(2, "0")} ITEMS
                    </span>
                  </div>

                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-footnote">
            <Sparkles size={14} />
            ALWAYS LEARNING · ALWAYS BUILDING
          </div>
        </section>

        {/* PROJECTS */}

        <section className="work-section section-pad" id="work">
          <div className="section-index">
            <span>03</span>
            <span>MY PROJECTS</span>
          </div>

          <div className="work-heading">
            <div>
              <p className="kicker">A FEW THINGS I'VE BUILT</p>
              <h2>
                Created with <em>curiosity.</em>
              </h2>
            </div>

            <p className="work-aside">
              Three projects exploring full-stack development,
              Android applications, and information security.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <button
                className="project-card"
                key={project.number}
                onClick={() => setActiveProject(project)}
              >
                <div className={`project-art ${project.accent}`}>
                  <span className="project-number">
                    {project.number} / 03
                  </span>

                  <span className="project-art-mark">
                    {project.mark}
                  </span>

                  <span className="project-art-caption">
                    {project.type}
                  </span>

                  <span className="project-open">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <div className="project-info">
                  <div>
                    <span className="project-type">
                      {project.type}
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.subtitle}</p>
                  </div>

                  <span className="project-year">{project.year}</span>
                </div>

                <div className="project-card-bottom">
                  <span>VIEW PROJECT DETAILS</span>
                  <ArrowUpRight size={14} />
                </div>
              </button>
            ))}
          </div>

          <div className="work-note">
            <span>✳</span> EVERY PROJECT IS AN OPPORTUNITY TO LEARN
          </div>
        </section>

        {/* EDUCATION */}

        <section className="skills-section section-pad" id="education">
          <div className="section-index">
            <span>04</span>
            <span>EDUCATION</span>
          </div>

          <div className="skills-heading">
            <div>
              <p className="kicker">MY ACADEMIC JOURNEY</p>
              <h2>
                Learning is <em>everything.</em>
              </h2>
            </div>
          </div>

          <div className="skill-group education-card">
            <div className="skill-group-head">
              <GraduationCap size={22} />
              <h3>BACHELOR OF TECHNOLOGY</h3>
              <span className="skill-count">2022 — 2026</span>
            </div>

            <h2>B.Tech in Computer Science & Design</h2>

            <p className="body-copy">
              Dr. B.C. Roy Engineering College, Durgapur,
              West Bengal
            </p>

            <p className="body-copy">
              Maulana Abul Kalam Azad University of Technology
              (MAKAUT), West Bengal
            </p>

            <div className="education-score">
              CGPA: <strong>7.57</strong>
            </div>
          </div>
        </section>

        {/* QUOTE */}

        <section className="interlude">
          <div className="interlude-sky" />

          <div className="interlude-content">
            <span className="interlude-mark">✳</span>

            <p>
              “The best way to predict the future
              <br />
              is to <em>build something.</em>”
            </p>

            <span className="interlude-caption">
              A NOTE TO SELF — KEEP BUILDING
            </span>
          </div>

          <div className="interlude-bottom">
            <span>THINK DIFFERENTLY</span>
            <span>✦</span>
            <span>CREATE SOMETHING MEANINGFUL</span>
          </div>
        </section>

        {/* CONTACT */}

        <section className="contact-section section-pad" id="contact">
          <div className="section-index">
            <span>05</span>
            <span>GET IN TOUCH</span>
          </div>

          <div className="contact-grid">
            <div className="contact-copy">
              <p className="kicker">LET'S CONNECT</p>

              <h2>
                Every opportunity
                <br />
                starts with <em>hello.</em>
              </h2>

              <p className="body-copy">
                I'm looking for entry-level Software Engineer
                opportunities and opportunities to learn, collaborate,
                and build useful products. Feel free to get in touch.
              </p>

              <a
                className="button button-dark"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
                target="_blank"
                rel="noreferrer"
              >
                <Mail size={15} />
                EMAIL ME
                <ArrowUpRight size={15} />
              </a>

              <a
  className="button button-dark"
  href={`tel:${phone}`}
  style={{ marginTop: "12px" }}
  aria-label="Call me"
  title="Call me"
>
  <Phone size={15} />
  CALL ME
</a>
            </div>

            <div className="contact-card">
              <div className="contact-card-top">
                <span>POSTCARD NO. 005</span>
                <span>✳</span>
              </div>

              <div className="postmark">
                GREETINGS
                <br />
                FROM
                <br />
                <strong>KOLKATA</strong>
              </div>

              <div className="postcard-lines">
                <span />
                <span />
                <span />
              </div>

              <div className="postcard-bottom">
                <span>TO: THE NEXT OPPORTUNITY</span>
                <span>WITH CURIOSITY, MANISH</span>
              </div>

              <div className="postcard-stamp">
                ✦
                <br />
                <small>
                  INDIA
                  <br />
                  2026
                </small>
              </div>
            </div>
          </div>

          <div className="social-row">
            <span>FIND ME AROUND THE INTERNET</span>

            <div>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GITHUB <ArrowUpRight size={12} />
              </a>

              <a
                href="https://www.linkedin.com/in/manish-jha-dev/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LINKEDIN <ArrowUpRight size={12} />
              </a>

              <a href={`mailto:${email}`}>
                <Mail size={16} /> EMAIL <ArrowUpRight size={12} />
              </a>

              <a href={`tel:${phone}`}>
                <Phone size={16} /> PHONE <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <a className="footer-logo" href="#home">M.</a>

        <span>MADE WITH CURIOSITY & CODE.</span>

        <button onClick={rewind}>
          <RotateCcw size={13} />
          BACK TO THE BEGINNING
        </button>

        <span className="footer-year">© 2026</span>
      </footer>

      {/* PROJECT DETAILS MODAL */}

      {activeProject && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setActiveProject(null);
            }
          }}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>

            <span className="kicker">
              PROJECT NOTES / {activeProject.number}
            </span>

            <h2 id="modal-title">{activeProject.title}</h2>

            <p>{activeProject.description}</p>

            <div className="modal-stack">
              {activeProject.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>

            <a
              href={activeProject.link}
              target="_blank"
              rel="noreferrer"
              className="modal-link"
            >
              VIEW SOURCE <ExternalLink size={15} />
            </a>

            <span className="modal-foot">
              PROJECT DETAILS FROM MY DEVELOPMENT JOURNEY
            </span>
          </div>
        </div>
      )}

      <button
        className="floating-rewind"
        onClick={rewind}
        aria-label="Rewind to top"
        title="Rewind to the beginning"
      >
        <RotateCcw size={17} />
      </button>
    </div>
  );
}

export default App;
