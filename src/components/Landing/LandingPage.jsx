import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider } from '../../services/firebase';
import toast from 'react-hot-toast';
import './LandingPage.css';

// ─── Inline SVG Icons ─────────────────────────────────────────────────────────
const IconBolt = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);
const IconWrench = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);
const IconBook = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);
const IconPlay = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" />
  </svg>
);
const IconTest = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 11 12 14 22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
);
const IconUsers = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const IconCloud = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 16 12 12 8 16" />
    <line x1="12" y1="12" x2="12" y2="21" />
    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
  </svg>
);
const IconCode = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);
const IconTerminal = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

// ─── Feature Data ─────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: <IconBolt />,
    accent: '#8b5cf6',
    tag: 'AI',
    title: 'Error Explainer',
    desc: 'Paste an error — get the root cause and exact fix in plain language, instantly.',
    size: 'large', // spans 2 cols on desktop
  },
  {
    icon: <IconWrench />,
    accent: '#10b981',
    tag: 'AI',
    title: 'One-Click Fix',
    desc: 'Rewrites your buggy code with a clean, working version. One button.',
    size: 'normal',
  },
  {
    icon: <IconPlay />,
    accent: '#f97316',
    tag: 'AI',
    title: 'Execution Visualizer',
    desc: 'Step through your code line-by-line. Watch every variable change in real time.',
    size: 'normal',
  },
  {
    icon: <IconBook />,
    accent: '#3b82f6',
    tag: 'AI',
    title: 'Logic Breakdown',
    desc: 'Get a step-by-step explanation of what your code actually does, with Big-O complexity.',
    size: 'normal',
  },
  {
    icon: <IconTest />,
    accent: '#ec4899',
    tag: 'AI',
    title: 'Test Case Generator',
    desc: 'Auto-generate edge cases, corner cases, and stress tests for your solution.',
    size: 'normal',
  },
  {
    icon: <IconUsers />,
    accent: '#4ec9b0',
    tag: 'Collab',
    title: 'Real-Time Rooms',
    desc: 'Create a room, share the ID. Edit together with access control and live team chat.',
    size: 'large',
  },
  {
    icon: <IconCode />,
    accent: '#dcdcaa',
    tag: 'Editor',
    title: 'Monaco Editor',
    desc: 'The same engine powering VS Code — with syntax highlighting, snippets, and autocomplete.',
    size: 'normal',
  },
  {
    icon: <IconCloud />,
    accent: '#60a5fa',
    tag: 'Editor',
    title: 'Save & Download',
    desc: 'Sign in to save code to Firestore. Download any file with one click.',
    size: 'normal',
  },
  {
    icon: <IconTerminal />,
    accent: '#a78bfa',
    tag: 'Engine',
    title: '18+ Languages',
    desc: 'Python, C++, Java, Go, Rust, SQLite and more — powered by Wandbox, always free.',
    size: 'normal',
  },
];

const LANGUAGES = [
  'Python',
  'JavaScript',
  'TypeScript',
  'Java',
  'C++',
  'C',
  'C#',
  'Go',
  'Rust',
  'Ruby',
  'PHP',
  'Swift',
  'Perl',
  'Lua',
  'Scala',
  'Haskell',
  'SQL',
  'Bash',
];

const STATS = [
  { value: '18+', label: 'Languages' },
  { value: '5', label: 'AI Features' },
  { value: '∞', label: 'Free Forever' },
  { value: '0', label: 'Setup Required' },
];

const FOOTER_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Languages', href: '#languages' },
  { label: 'Open Editor', href: '/editor' },
  { label: 'Contact', href: 'mailto:support@debugra.tech' },
];

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/omkhandare55/Debugra',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M12 1C5.925 1 1 5.925 1 12a11 11 0 0 0 7.532 10.472c.55.1.75-.238.75-.53v-1.87c-3.064.666-3.71-1.48-3.71-1.48-.5-1.26-1.22-1.596-1.22-1.596-1-.68.076-.666.076-.666 1.12.08 1.71 1.16 1.71 1.16.98 1.68 2.57 1.2 3.2.92.1-.72.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.42 0-1.2.42-2.18 1.1-2.95-.12-.28-.48-1.42.1-2.96 0 0 .9-.28 2.95 1.1a10.2 10.2 0 0 1 5.36 0c2.05-1.38 2.95-1.1 2.95-1.1.58 1.54.22 2.68.1 2.96.68.77 1.1 1.75 1.1 2.95 0 4.2-2.56 5.14-5 5.42.4.34.76 1 .76 2.02v3c0 .3.2.64.76.53A11 11 0 0 0 23 12c0-6.075-4.925-11-11-11Z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/debugra',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M22.46 6c-.77.34-1.58.57-2.44.67a4.27 4.27 0 0 0 1.88-2.36 8.51 8.51 0 0 1-2.7 1.04 4.22 4.22 0 0 0-7.18 3.85A12 12 0 0 1 3.11 4.7a4.22 4.22 0 0 0 1.3 5.63 4.2 4.2 0 0 1-1.92-.53v.06a4.22 4.22 0 0 0 3.38 4.14 4.26 4.26 0 0 1-1.91.07 4.22 4.22 0 0 0 3.94 2.93A8.48 8.48 0 0 1 2 19.54a11.99 11.99 0 0 0 6.49 1.9c7.79 0 12.05-6.45 12.05-12.04 0-.18 0-.36-.01-.54A8.6 8.6 0 0 0 22.46 6Z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:support@debugra.tech',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M3 6.75A2.75 2.75 0 0 1 5.75 4h12.5A2.75 2.75 0 0 1 21 6.75v10.5A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75Zm2.13-.39 6.12 4.58a1.25 1.25 0 0 0 1.5 0l6.12-4.58A1.25 1.25 0 0 0 18.25 6H5.75c-.5 0-.95.24-1.25.66ZM19 8.7 13.3 13.03a3.75 3.75 0 0 1-4.6 0L5 8.7V17.25c0 .14.11.25.25.25h13.5c.14 0 .25-.11.25-.25V8.7Z" />
      </svg>
    ),
  },
];

// ─── Tag accent colors ─────────────────────────────────────────────────────────
const TAG_COLORS = {
  AI: { bg: 'rgba(139,92,246,0.15)', color: '#a78bfa' },
  Collab: { bg: 'rgba(78,201,176,0.12)', color: '#4ec9b0' },
  Editor: { bg: 'rgba(59,130,246,0.12)', color: '#60a5fa' },
  Engine: { bg: 'rgba(249,115,22,0.12)', color: '#fb923c' },
};

const FooterSection = ({ newsletterEmail, setNewsletterEmail, onNewsletterSubmit }) => (
  <footer className="landing-footer">
    <div className="footer-grid">
      <div>
        <div className="footer-brand-row">
          <img src="/icon-dark.svg" height="24" alt="Debugra logo" />
          <div>
            <p className="footer-brand-name">Debugra</p>
            <p className="footer-brand-tag">In-browser debugging for builders.</p>
          </div>
        </div>
        <p className="footer-text">
          Debugra brings fast error fixing, live code execution, and collaboration into one polished
          developer workspace.
        </p>
      </div>

      <div className="footer-links">
        <p className="footer-section-title">Quick links</p>
        {FOOTER_LINKS.map((item) => (
          <a key={item.label} className="footer-link" href={item.href}>
            {item.label}
          </a>
        ))}
      </div>

      <div className="footer-newsletter">
        <p className="footer-section-title">Stay updated</p>
        <p className="footer-text footer-text-small">
          Get occasional product updates, launch notes, and release news.
        </p>
        <form className="footer-newsletter-form" onSubmit={onNewsletterSubmit}>
          <input
            type="email"
            value={newsletterEmail}
            onChange={(event) => setNewsletterEmail(event.target.value)}
            className="footer-input"
            placeholder="you@example.com"
            aria-label="Email for newsletter"
            required
          />
          <button type="submit" className="footer-submit">
            Subscribe
          </button>
        </form>
        <div className="footer-social-row">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              className="footer-social-link"
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </div>

    <div className="footer-bottom-bar">
      <p className="footer-bottom-copy">© 2026 Debugra. Crafted for developers, built for confidence.</p>
      <div className="footer-bottom-links">
        <a href="mailto:support@debugra.tech">support@debugra.tech</a>
        <a href="https://github.com/omkhandare55/Debugra" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success('Welcome!');
      navigate('/editor');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignUp) {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (name) await updateProfile(cred.user, { displayName: name });
        toast.success('Account created!');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success('Welcome back!');
      }
      navigate('/editor');
    } catch (err) {
      toast.error(err.message);
    }
    setLoading(false);
  };

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast.success('Thanks! We will keep you posted.');
    setNewsletterEmail('');
  };

  return (
    <div className="landing-root">
      {/* ===== NAVBAR ===== */}
      <nav className="landing-nav">
        <div className="landing-nav-left">
          <img src="/icon-dark.svg" height="26" alt="Debugra Logo" />
          <span className="landing-logo">Debugra</span>
          <span
            style={{
              fontSize: '0.6rem',
              color: '#6a6a6a',
              fontFamily: 'JetBrains Mono, monospace',
              marginLeft: '4px',
              paddingBottom: '1px',
            }}
          >
            v1.0
          </span>
        </div>
        <div className="landing-nav-right desktop-only">
          <a href="#features" className="landing-nav-link">
            Features
          </a>
          <a href="#languages" className="landing-nav-link">
            Languages
          </a>
          <button onClick={() => setShowLogin(true)} className="landing-btn-outline">
            Log In
          </button>
          <button
            onClick={() => {
              setIsSignUp(true);
              setShowLogin(true);
            }}
            className="landing-btn-primary"
          >
            Sign Up Free
          </button>
        </div>
        <button
          className="mobile-menu-btn mobile-only"
          aria-label="Toggle mobile menu"
          aria-expanded={mobileMenu}
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {mobileMenu ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {mobileMenu && (
        <div className="mobile-dropdown">
          <a href="#features" className="mobile-dropdown-link" onClick={() => setMobileMenu(false)}>
            Features
          </a>
          <a
            href="#languages"
            className="mobile-dropdown-link"
            onClick={() => setMobileMenu(false)}
          >
            Languages
          </a>
          <button
            onClick={() => {
              setShowLogin(true);
              setMobileMenu(false);
            }}
            className="mobile-dropdown-link"
          >
            Log In
          </button>
          <button
            onClick={() => {
              setIsSignUp(true);
              setShowLogin(true);
              setMobileMenu(false);
            }}
            className="landing-btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
          >
            Sign Up Free
          </button>
        </div>
      )}

      {/* ===== HERO ===== */}
      <section className="landing-hero">
        <div className="hero-glow" />
        <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            Live at debugra.tech · Free · No setup
          </div>

          <h1 className="hero-title">
            Write code.
            <br />
            <span className="hero-gradient-text">Break it. Fix it fast.</span>
          </h1>

          <p className="hero-subtitle">
            An in-browser IDE with Monaco editor, Wandbox execution for 18+ languages, AI error
            fixing, execution visualization, and real-time multiplayer rooms.
          </p>

          <div className="hero-cta d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <button
              onClick={() => navigate('/editor')}
              className="landing-btn-primary landing-btn-lg"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ marginRight: '8px' }}
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Open Editor — it&apos;s free 
            </button>
            <button onClick={() => setShowLogin(true)} className="landing-btn-ghost landing-btn-lg">
              Sign in to save code
            </button>
          </div>

          {/* Stats row */}
          <div className="hero-stats">
            {STATS.map((s) => (
              <div key={s.label} className="hero-stat">
                <span className="hero-stat-value">{s.value}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EDITOR PREVIEW ===== */}
      <section className="landing-section container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="editor-preview">
              <div className="preview-chrome">
                <div className="preview-dot" style={{ background: '#ff5f57' }} />
                <div className="preview-dot" style={{ background: '#febc2e' }} />
                <div className="preview-dot" style={{ background: '#28c840' }} />
                <span className="preview-chrome-label">debugra.tech — main.py — Python 3</span>
              </div>
              <div className="preview-toolbar flex-wrap gap-2">
                <div className="d-flex gap-2 align-items-center">
                  <span className="preview-tag">Python 3</span>
                  <span
                    className="d-none d-sm-inline"
                    style={{ fontSize: '0.65rem', color: '#6a6a6a' }}
                  >
                    14px
                  </span>
                </div>
                <div className="d-flex gap-2 align-items-center ms-auto">
                  <span className="preview-tag d-none d-md-inline">Tests</span>
                  <span className="preview-tag">Explain</span>
                  <span
                    className="preview-tag"
                    style={{ color: '#dcdcaa', borderColor: 'rgba(220,220,170,0.3)' }}
                  >
                    Fix
                  </span>
                  <span className="preview-run-tag">▶ Run</span>
                </div>
              </div>
              <div className="row g-0 preview-body flex-column flex-md-row">
                <div className="col-12 col-md-8 preview-code">
                  <code>
                    <span className="ln">1</span>
                    <span style={{ color: '#569cd6' }}>def</span>{' '}
                    <span style={{ color: '#dcdcaa' }}>two_sum</span>
                    <span style={{ color: '#d4d4d4' }}>(nums, target):{'\n'}</span>
                    <span className="ln">2</span>
                    <span style={{ color: '#d4d4d4' }}>
                      {' '}
                      seen = {'{}'}
                      {'\n'}
                    </span>
                    <span className="ln">3</span>
                    <span style={{ color: '#569cd6' }}> for</span>{' '}
                    <span style={{ color: '#9cdcfe' }}>i, num</span>{' '}
                    <span style={{ color: '#569cd6' }}> in</span>{' '}
                    <span style={{ color: '#dcdcaa' }}> enumerate</span>
                    <span style={{ color: '#d4d4d4' }}>(nums):{'\n'}</span>
                    <span className="ln">4</span>
                    <span style={{ color: '#d4d4d4' }}> diff = target - num{'\n'}</span>
                    <span className="ln highlight-ln">5</span>
                    <span style={{ color: '#569cd6' }}> if</span>{' '}
                    <span style={{ color: '#9cdcfe' }}> diff</span>{' '}
                    <span style={{ color: '#569cd6' }}> in</span>{' '}
                    <span style={{ color: '#9cdcfe' }}> seen</span>
                    <span style={{ color: '#d4d4d4' }}>:{'\n'}</span>
                    <span className="ln highlight-ln">6</span>
                    <span style={{ color: '#d4d4d4' }}> </span>
                    <span style={{ color: '#569cd6' }}>return</span>
                    <span style={{ color: '#d4d4d4' }}> [seen[diff], i]{'\n'}</span>
                    <span className="ln">7</span>
                    <span style={{ color: '#d4d4d4' }}> seen[num] = i</span>
                  </code>
                </div>
                <div className="col-12 col-md-4 preview-output">
                  <div className="d-flex gap-1 mb-3">
                    <span className="preview-output-tab active">Output</span>
                    <span className="preview-output-tab">Errors</span>
                    <span className="preview-output-tab">AI</span>
                  </div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.78rem',
                      lineHeight: 1.8,
                    }}
                  >
                    <div className="preview-success-badge">✓ SUCCESS</div>
                    <div className="text-light mt-2">[0, 1]</div>
                    <div className="mt-2" style={{ color: '#6a6a6a', fontSize: '0.68rem' }}>
                      Time: 0.03s
                    </div>
                  </div>
                </div>
              </div>
              <div className="preview-statusbar">
                <div className="d-flex gap-3">
                  <span>⊞ Python</span>
                  <span className="d-none d-sm-inline">UTF-8</span>
                  <span className="d-none d-sm-inline">Ln 6, Col 1</span>
                </div>
                <div className="d-flex gap-3">
                  <span className="d-none d-sm-inline">Wandbox API</span>
                  <span style={{ color: '#8b5cf6' }}>✦ Debugra</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES BENTO GRID ===== */}
      <section id="features" className="landing-section container">
        <div className="section-header">
          <p className="section-eyebrow">What&apos;s inside</p>
          <h2 className="section-title">
            Built for people who
            <br />
            <span style={{ color: 'var(--text-mid)' }}>actually write code.</span>
          </h2>
        </div>

        <div className="bento-grid">
          {FEATURES.map((f, i) => {
            const tagStyle = TAG_COLORS[f.tag] || {};
            return (
              <div
                key={i}
                className={`bento-card ${f.size === 'large' ? 'bento-large' : ''}`}
                style={{ '--card-accent': f.accent }}
              >
                <div
                  className="bento-icon"
                  style={{ color: f.accent, background: `${f.accent}18` }}
                >
                  {f.icon}
                </div>
                <div
                  className="bento-tag"
                  style={{ background: tagStyle.bg, color: tagStyle.color }}
                >
                  {f.tag}
                </div>
                <h3 className="bento-title">{f.title}</h3>
                <p className="bento-desc">{f.desc}</p>
                <div className="bento-glow" style={{ background: f.accent }} />
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== LANGUAGES ===== */}
      <section id="languages" className="landing-section container text-center">
        <div className="section-header">
          <p className="section-eyebrow">Engine</p>
          <h2 className="section-title">
            18+ Languages.
            <br />
            <span style={{ color: 'var(--text-2)' }}>Powered by Wandbox.</span>
          </h2>
          <p className="section-subtitle">
            Permanent free API — no API key, no rate limits for learning.
          </p>
        </div>
        <div className="lang-grid">
          {LANGUAGES.map((lang) => (
            <span key={lang} className="lang-chip">
              {lang}
            </span>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="landing-cta-section">
        <div className="cta-glow" />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <p className="section-eyebrow">Start now</p>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
            Your next debugging session
            <br />
            starts here.
          </h2>
          <p className="section-subtitle">No install. No signup required. Just open and write.</p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center mt-4">
            <button
              onClick={() => navigate('/editor')}
              className="landing-btn-primary landing-btn-lg"
              style={{ boxShadow: '0 8px 40px rgba(139,92,246,0.35)' }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ marginRight: '8px' }}
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Open Editor
            </button>
            <button
              onClick={() => {
                setIsSignUp(true);
                setShowLogin(true);
              }}
              className="landing-btn-ghost landing-btn-lg"
            >
              Create free account
            </button>
          </div>
          <p style={{ marginTop: '20px', fontSize: '0.75rem', color: '#4a4a6a' }}>
            debugra.tech · Free · Open Source
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <FooterSection
        newsletterEmail={newsletterEmail}
        setNewsletterEmail={setNewsletterEmail}
        onNewsletterSubmit={handleNewsletterSubmit}
      />

      {/* ===== LOGIN MODAL ===== */}
      {showLogin && (
        <div className="modal-backdrop" onClick={() => setShowLogin(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
            <p className="modal-subtitle">
              {isSignUp ? 'Sign up to save code & collaborate' : 'Sign in to access saved code'}
            </p>

            <button onClick={handleGoogle} className="google-btn">
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>

            <div className="modal-divider">
              <div className="modal-divider-line" />
              <span>or use email</span>
              <div className="modal-divider-line" />
            </div>

            <form onSubmit={handleSubmit}>
              {isSignUp && (
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-label="Full Name"
                  placeholder="Full Name"
                  className="modal-input"
                  required
                />
              )}
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                placeholder="Email"
                type="email"
                className="modal-input"
                required
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-label="Password"
                placeholder="Password"
                type="password"
                className="modal-input"
                required
                minLength={6}
              />
              <button
                type="submit"
                disabled={loading}
                className="landing-btn-primary"
                style={{ width: '100%', padding: '10px', marginTop: '4px' }}
              >
                {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <p className="modal-toggle">
              {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
              <button onClick={() => setIsSignUp(!isSignUp)} className="modal-toggle-btn">
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
