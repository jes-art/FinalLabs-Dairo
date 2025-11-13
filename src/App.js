// src/App.js
import React, { useState } from "react";

/*
  Simple, responsive portfolio built with plain CSS (no Tailwind).
  Works inside your current Docker React setup.
*/

const sampleProjects = [
  {
    id: 1,
    title: "Inventory Management System",
    description:
      "A Java-based inventory system with CRUD operations, search, and printable reports.",
    tags: ["Java", "Swing", "SQLite"],
    live: "#",
    repo: "#",
    img: "https://i.pinimg.com/1200x/cc/5b/a9/cc5ba926e64da306e91033367575ee44.jpg",
  },
  {
    id: 2,
    title: "Flutter Photo Gallery",
    description: "A responsive Flutter gallery app with local image caching and filters.",
    tags: ["Flutter", "Dart", "Responsive"],
    live: "#",
    repo: "#",
    img: "https://i.pinimg.com/736x/5c/74/18/5c741896c229a4181407a7b31c2b6921.jpg",
  },
  {
    id: 3,
    title: "Personal Blog (React)",
    description: "A headless-CMS-powered blog using markdown and fast client-side routing.",
    tags: ["React", "Markdown", "Vite"],
    live: "#",
    repo: "#",
    img: "https://i.pinimg.com/1200x/65/28/9e/65289e2e5cda249eefff80ab4311d071.jpg",
  },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = sampleProjects.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.tags.join(" ").toLowerCase().includes(query.toLowerCase())
  );

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Thanks ${form.name || "there"}! Your message was received.`);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="site">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <div className="avatar">JT</div>
            <div>
              <h1 className="brand-name">Junver T. Dairo</h1>
              <div className="brand-sub">Software Developer — Java | React | Flutter</div>
            </div>
          </div>

          <nav className="nav">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#contact" className="contact-btn">Contact</a>
          </nav>

          <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            ☰
          </button>
        </div>

        {mobileOpen && (
          <div className="mobile-menu">
            <a href="#projects" onClick={() => setMobileOpen(false)}>Projects</a>
            <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
            <a href="#skills" onClick={() => setMobileOpen(false)}>Skills</a>
            <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
          </div>
        )}
      </header>

      <main className="container main">
        <section className="hero">
          <div className="hero-left">
            <h2>Hi, I'm <span className="accent">Junver</span> — Computer Science a Student.</h2>
            <p className="muted">
              I build user-friendly apps and systems with clear code and useful features.
              I enjoy solving problems with practical solutions — from backend logic to polished UI.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn primary">See Projects</a>
              <a href="#contact" className="btn outline">Get in touch</a>
            </div>

            <div className="stats">
              <div className="stat"><strong>12+</strong><div className="stat-label">Projects</div></div>
              <div className="stat"><strong>4 yrs</strong><div className="stat-label">Experience</div></div>
              <div className="stat"><strong>3</strong><div className="stat-label">Languages</div></div>
            </div>
          </div>

          <div className="hero-right">
            <img alt="hero" src="https://scontent.fmnl8-4.fna.fbcdn.net/v/t39.30808-6/514405759_122118281936887107_6448585365537921132_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHbmob69KyDY2xXQ6fNAJh1OJ6fItndAa04np8i2d0BrX-5KFDSf6CKYPBf9sbjLStuaipWhEGwEJi7DBTMa1n5&_nc_ohc=chrypgtTR5sQ7kNvwG6A4pd&_nc_oc=AdntJYLTs3kEroFWb55CmAtSnLtA7NdTsFkZPLszhdaPrgztRVX1p4QgZwOgXOVwy-g&_nc_zt=23&_nc_ht=scontent.fmnl8-4.fna&_nc_gid=Ma5qmonk74M2cRm0TVM00A&oh=00_AfgxsrhhGs2x_g8YtuCH7lgi7lcwIep43mKQ3ZsYsdBOsg&oe=691B5A70" />
          </div>
        </section>

        <section id="skills" className="section">
          <h3>Skills</h3>
          <p className="muted">Tools and technologies I use frequently.</p>
          <div className="skills-grid">
            {['Java','React','SQL','CSS','Git','Testing'].map(s => (
              <div key={s} className="skill-card">{s}</div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-head">
            <div>
              <h3>Projects</h3>
              <p className="muted">Selected works — built to learn and solve real problems.</p>
            </div>

            <div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tags..."
                className="input"
              />
            </div>
          </div>

          <div className="projects-grid">
            {filtered.map(p => (
              <article key={p.id} className="project-card">
                <img src={p.img} alt={p.title} />
                <div className="project-body">
                  <h4>{p.title}</h4>
                  <p className="muted small">{p.description}</p>
                  <div className="project-footer">
                    <div className="tags">
                      {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                    </div>
                    <div className="links">
                      <a href={p.live}>Live</a>
                      <a href={p.repo}>Repo</a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section about">
          <h3>About Me</h3>
          <div className="about-grid">
            <div>
              <p className="muted">I enjoy building software that helps people. I focus on readable code, simple APIs, and just clean interfaces. My favorite part of development is taking a problems convert into maintainable solution.</p>

              <ul className="about-list">
               <li> I knowledgeable in OPP</li>
                <li>Experience building cross-platform apps with Flutter</li>
                <li>Comfortable with relational databases and REST APIs</li>
              </ul>
            </div>

            <div className="about-image">
              <img src="https://scontent.fmnl8-4.fna.fbcdn.net/v/t39.30808-6/514405759_122118281936887107_6448585365537921132_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeHbmob69KyDY2xXQ6fNAJh1OJ6fItndAa04np8i2d0BrX-5KFDSf6CKYPBf9sbjLStuaipWhEGwEJi7DBTMa1n5&_nc_ohc=chrypgtTR5sQ7kNvwG6A4pd&_nc_oc=AdntJYLTs3kEroFWb55CmAtSnLtA7NdTsFkZPLszhdaPrgztRVX1p4QgZwOgXOVwy-g&_nc_zt=23&_nc_ht=scontent.fmnl8-4.fna&_nc_gid=Ma5qmonk74M2cRm0TVM00A&oh=00_AfgxsrhhGs2x_g8YtuCH7lgi7lcwIep43mKQ3ZsYsdBOsg&oe=691B5A70" alt="about" />
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <h3>Contact</h3>
          <p className="muted">Want to work together? Send a message and I'll reply when I can.</p>

          <form onSubmit={handleSubmit} className="contact-form">
            <input
              className="input"
              placeholder="Example: Junver T. Dairo"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="input"
              placeholder="Example: kingjunver@gmail.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              className="input textarea"
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <div className="form-actions">
              <button type="submit" className="btn primary">Send Message</button>
            </div>
          </form>
        </section>

       
      </main>
    </div>
  );
}
