import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';

// ---------- EDIT YOUR DETAILS HERE ----------
const me = {
  name: 'Vinay Vishwakarma',
  location: 'Maharashtra, India',
  studying: 'MCA / IT',   // change to your exact course
  email: 'vinaymusclebuilding@gmail.com',
  github: 'https://github.com/your-VinayC0dEr',
};

const skills = [
  { group: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { group: 'Libraries', items: ['Leaflet.js', 'Three.js', 'Firebase'] },
  { group: 'Other', items: ['Python', 'Web Audio API', 'Git'] },
];

const projects = [
  {
    name: 'Emotion Map',
    type: 'College project',
    about:
      'A progressive web app where people pin their mood on an interactive map of India, with a globe-to-map transition and live analytics.',
    stack: ['JavaScript', 'Leaflet.js', 'Three.js', 'Firebase'],
  },
  {
    name: 'Game Mechanics Simulator',
    type: 'Personal project',
    about:
      'A single-file browser app that simulates Dice, Limbo, Mines, Crash and Plinko, using a seeded random number system and sound effects.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Web Audio API'],
  },
  {
    name: 'This portfolio',
    type: 'College practical',
    about: 'A small multi-page site built with React and React Router.',
    stack: ['React', 'React Router', 'CSS'],
  },
];
// --------------------------------------------

function Home() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="hello">Hi, I'm {me.name}.</p>
        <h1>I build interactive things for the browser.</h1>
        <p className="sub">
          I'm an IT student from {me.location}. I like maps, games and
          small tools, and I learn by building them.
        </p>
        <div className="actions">
          <NavLink to="/projects" className="btn primary">View projects</NavLink>
          <NavLink to="/contact" className="btn ghost">Get in touch</NavLink>
        </div>
      </div>

      <div className="pinfield" aria-hidden="true">
        <span className="pin p1"><i>calm</i></span>
        <span className="pin p2"><i>excited</i></span>
        <span className="pin p3"><i>curious</i></span>
        <span className="pin p4"><i>focused</i></span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="page">
      <h1>About</h1>
      <div className="about-grid">
        <div>
          <p>
            I'm a student from {me.location}, studying {me.studying}. I
            enjoy building projects that run in the browser, especially
            maps, games and anything interactive.
          </p>
          <p>
            My goal is to keep improving my skills and work in the IT
            industry as a developer.
          </p>
        </div>
        <dl className="facts">
          <dt>Location</dt>
          <dd>{me.location}</dd>
          <dt>Studying</dt>
          <dd>{me.studying}</dd>
          <dt>Focus</dt>
          <dd>Front-end and interactive web apps</dd>
        </dl>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="page">
      <h1>Skills</h1>
      <div className="rows">
        {skills.map((s) => (
          <div className="row skill-row" key={s.group}>
            <h2>{s.group}</h2>
            <ul className="chips">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <div className="rows">
        {projects.map((p) => (
          <article className="row project" key={p.name}>
            <div className="project-head">
              <h2>{p.name}</h2>
              <span className="type">{p.type}</span>
            </div>
            <p>{p.about}</p>
            <ul className="chips">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="page">
      <h1>Contact</h1>
      <p className="muted">
        I'm open to internships and collaborations. Email is the quickest way to reach me.
      </p>
      <a className="big-link" href={`mailto:${me.email}`}>{me.email}</a>
      <p className="muted">
        You can also find my code on{' '}
        <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>.
      </p>
    </section>
  );
}

function NotFound() {
  return (
    <section className="page">
      <h1>Page not found</h1>
      <p className="muted">The page you opened doesn't exist.</p>
      <NavLink to="/" className="btn primary">Go to home</NavLink>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="bar">
          <NavLink to="/" className="brand">{me.name}</NavLink>
          <nav>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/skills">Skills</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="bar">
          <p>© 2026 {me.name}</p>
          <p>Built with React</p>
        </div>
      </footer>
    </BrowserRouter>
  );
}

export default App;