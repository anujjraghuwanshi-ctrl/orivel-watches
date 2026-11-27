import { Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'

const watches = [
  { id: 1, name: 'Aurelia', ref: 'OR-01', price: '₹24,900', desc: 'Quiet automatic' },
  { id: 2, name: 'Nocturne', ref: 'OR-02', price: '₹28,500', desc: 'Dark dial, brass hands' },
  { id: 3, name: 'Solace', ref: 'OR-03', price: '₹22,800', desc: 'Warm cream dial' },
  { id: 4, name: 'Vespera', ref: 'OR-04', price: '₹31,200', desc: 'Limited edition' },
]

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">ORIVEL</Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <button className="mobile-menu-btn" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(22,19,17,0.08)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/collections" onClick={() => setOpen(false)}>Collections</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </header>
  )
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>ORIVEL</h1>
          <p className="tagline">Wristwear with a quiet finish</p>
          <Link to="/collections" className="btn">Explore the collection</Link>
        </div>
      </section>

      <section className="section" style={{ background: '#EDE8E0' }}>
        <div className="container">
          <h2 className="section-title">Selected Pieces</h2>
          <div className="grid">
            {watches.slice(0, 3).map(w => (
              <div key={w.id} className="card">
                <div className="card-img">Coming soon</div>
                <div className="card-body">
                  <h3 className="card-title serif">{w.name}</h3>
                  <p className="card-meta">{w.ref} · {w.desc}</p>
                  <p className="card-price">{w.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/collections" className="btn btn-outline">View all</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Quiet luxury</h2>
          <p className="about-text">
            ORIVEL creates original timepieces for those who prefer presence over noise. 
            Each piece is designed with restraint — warm materials, measured proportions, 
            and a finish that feels considered rather than announced.
          </p>
        </div>
      </section>
    </>
  )
}

function Collections() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Collections</h2>
        <div className="grid">
          {watches.map(w => (
            <div key={w.id} className="card">
              <div className="card-img">Coming soon</div>
              <div className="card-body">
                <h3 className="card-title serif">{w.name}</h3>
                <p className="card-meta">{w.ref} · {w.desc}</p>
                <p className="card-price">{w.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">About ORIVEL</h2>
        <p className="about-text" style={{ marginBottom: 24 }}>
          ORIVEL is a quiet luxury watch boutique born in India. 
          We believe a watch should feel like a natural extension of the wearer — 
          not a statement, but a companion.
        </p>
        <p className="about-text">
          Our design language draws from warm paper, deep ink, and soft brass. 
          Every detail is intentional. Nothing is loud.
        </p>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <div className="contact-box">
          <p>For enquiries, collaborations, or private viewings</p>
          <p style={{ marginTop: 24, color: 'var(--ink)' }}>hello@orivel.in</p>
          <p style={{ marginTop: 8 }}>Indore, India</p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} ORIVEL. Wristwear with a quiet finish.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}