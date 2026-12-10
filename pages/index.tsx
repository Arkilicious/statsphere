import Head from 'next/head';
import { FormEvent, useState } from 'react';
import { api } from '@appdeploy/client';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Landmark,
  Library,
  Mail,
  Menu,
  Network,
  Orbit,
  ShieldCheck,
  Sigma,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

const navItems = [
  ['Department', '#department'],
  ['Academics', '#academics'],
  ['Research', '#research'],
  ['Community', '#community'],
  ['Alumni', '#alumni'],
];

const focusAreas = [
  {
    icon: BarChart3,
    title: 'Statistical science',
    text: 'Build the foundations to reason clearly, interpret evidence and make decisions with data.',
  },
  {
    icon: BrainCircuit,
    title: 'Computational thinking',
    text: 'Explore modern statistical computing, analytical tools and emerging data technologies.',
  },
  {
    icon: Network,
    title: 'Research & discovery',
    text: 'Connect theory with practical questions through inquiry, collaboration and independent research.',
  },
];

const learningTracks = [
  {
    number: '01',
    title: 'Learn with purpose',
    text: 'Course information, learning materials and academic guidance in one connected space.',
    icon: BookOpen,
  },
  {
    number: '02',
    title: 'Explore with data',
    text: 'Discover statistical methods, interactive tools and practical learning resources.',
    icon: Activity,
  },
  {
    number: '03',
    title: 'Research with confidence',
    text: 'Find publications, discover research interests and develop your academic voice.',
    icon: Sigma,
  },
];

const communityLinks = [
  {
    icon: Users,
    title: 'Student community',
    text: 'A place for student connection, peer learning and shared departmental life.',
    href: '#student-community',
  },
  {
    icon: GraduationCap,
    title: 'Statistics Scholars',
    text: 'Celebrate academic excellence and achievements approved for public recognition.',
    href: '#scholars',
  },
  {
    icon: Landmark,
    title: 'Student leadership',
    text: 'Meet departmental representatives, discover initiatives and follow student activities.',
    href: '#leadership',
  },
  {
    icon: Orbit,
    title: 'Alumni network',
    text: 'Reconnect with graduates and build relationships across generations.',
    href: '#alumni',
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscriberName, setSubscriberName] = useState('');
  const [consent, setConsent] = useState(false);
  const [newsletterState, setNewsletterState] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  async function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsletterState('error');
      setNewsletterMessage('Enter a valid email address to continue.');
      return;
    }
    if (!consent) {
      setNewsletterState('error');
      setNewsletterMessage('Please consent to receive departmental updates.');
      return;
    }
    setNewsletterState('loading');
    setNewsletterMessage('');
    try {
      await api.post('/api/newsletter', {
        email: email.trim().toLowerCase(),
        name: subscriberName.trim(),
        consent: true,
      });
      setNewsletterState('success');
      setNewsletterMessage(
        'You are on the list. Thank you for connecting with the department.'
      );
      setEmail('');
      setSubscriberName('');
      setConsent(false);
    } catch {
      setNewsletterState('error');
      setNewsletterMessage(
        'We could not complete your subscription. Please try again shortly.'
      );
    }
  }

  return (
    <>
      <Head>
        <title>Department of Statistics | UNICROSS — STATSPHERE</title>
        <meta
          name="description"
          content="The digital home of the Department of Statistics, University of Cross River State. Learn, discover, analyse, connect and innovate."
        />
        <meta name="theme-color" content="#0B1220" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="site-shell">
        <div className="topline">
          <div className="topline-inner">
            <span>UNIVERSITY OF CROSS RIVER STATE</span>
            <span className="topline-right">
              <span className="live-dot" /> DEPARTMENTAL DIGITAL HOME{' '}
              <span className="topline-divider">/</span> CALABAR, NIGERIA
            </span>
          </div>
        </div>

        <header className="site-header">
          <a className="brand" href="#home" aria-label="STATSPHERE home">
            <span className="brand-mark">
              <Sigma size={27} strokeWidth={2.2} />
            </span>
            <span className="brand-copy">
              <strong>STATSPHERE</strong>
              <small>DEPARTMENT OF STATISTICS</small>
            </span>
          </a>
          <nav
            className={menuOpen ? 'main-nav nav-open' : 'main-nav'}
            aria-label="Main navigation"
          >
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="nav-mobile-portal"
              href="#portal"
              onClick={() => setMenuOpen(false)}
            >
              Portal access <ArrowUpRight size={14} />
            </a>
          </nav>
          <div className="header-actions">
            <a className="portal-link" href="#portal">
              Portal access <ArrowUpRight size={15} />
            </a>
            <button
              className="menu-toggle"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>

        <main>
          <section className="hero" id="home">
            <div className="hero-grid" />
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-content">
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line" /> FACULTY OF PHYSICAL SCIENCES{' '}
                <span className="eyebrow-dot">✳</span> UNICROSS
              </div>
              <h1>
                Where data
                <br />
                meets <em>discovery.</em>
              </h1>
              <p className="hero-lede">
                Explore statistical science. Develop analytical capabilities.
                Advance research. Connect with a community shaping the future
                through data.
              </p>
              <div className="hero-actions">
                <a href="#department" className="button button-teal">
                  Explore our department <ArrowRight size={17} />
                </a>
                <a href="#research" className="button button-ghost">
                  Discover research <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="hero-footnote">
                <span className="hero-footnote-mark">Σ</span>
                <span>
                  THINK CRITICALLY. MEASURE PRECISELY. DISCOVER WHAT MATTERS.
                </span>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="visual-caption">
                <span>FIG. 01</span>
                <span>THE LANGUAGE OF DATA</span>
              </div>
              <div className="visual-axis axis-x" />
              <div className="visual-axis axis-y" />
              <svg className="data-art" viewBox="0 0 580 480" fill="none">
                <defs>
                  <linearGradient
                    id="curve"
                    x1="70"
                    y1="370"
                    x2="500"
                    y2="70"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#12B8A6" stopOpacity=".08" />
                    <stop offset=".5" stopColor="#12B8A6" />
                    <stop offset="1" stopColor="#D9A441" />
                  </linearGradient>
                  <radialGradient id="glow">
                    <stop stopColor="#12B8A6" stopOpacity=".26" />
                    <stop offset="1" stopColor="#12B8A6" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="320" cy="220" r="185" fill="url(#glow)" />
                {Array.from({ length: 9 }).map((_, i) => (
                  <path
                    key={i}
                    d={`M ${60 + i * 54} 35 V 420`}
                    stroke="#A7C5D2"
                    strokeOpacity=".11"
                    strokeDasharray="3 8"
                  />
                ))}
                {Array.from({ length: 7 }).map((_, i) => (
                  <path
                    key={i}
                    d={`M 35 ${65 + i * 55} H 550`}
                    stroke="#A7C5D2"
                    strokeOpacity=".11"
                    strokeDasharray="3 8"
                  />
                ))}
                <path
                  d="M55 365 C115 360 120 320 160 327 S220 280 260 294 S325 235 360 249 S425 130 465 158 S510 86 540 70"
                  stroke="url(#curve)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M55 365 C115 360 120 320 160 327 S220 280 260 294 S325 235 360 249 S425 130 465 158 S510 86 540 70 L540 420 L55 420Z"
                  fill="url(#curve)"
                  fillOpacity=".07"
                />
                <path
                  d="M70 345 C145 270 180 290 235 240 S335 205 380 165 S470 125 520 45"
                  stroke="#D9A441"
                  strokeOpacity=".48"
                  strokeWidth="1.4"
                  strokeDasharray="5 7"
                />
                <circle cx="160" cy="327" r="5" fill="#12B8A6" />
                <circle cx="260" cy="294" r="5" fill="#12B8A6" />
                <circle cx="360" cy="249" r="5" fill="#12B8A6" />
                <circle cx="465" cy="158" r="6" fill="#D9A441" />
                <circle
                  cx="465"
                  cy="158"
                  r="15"
                  stroke="#D9A441"
                  strokeOpacity=".4"
                />
                <path
                  d="M465 158 L505 125"
                  stroke="#D9A441"
                  strokeOpacity=".6"
                />
                <rect
                  x="493"
                  y="95"
                  width="62"
                  height="28"
                  rx="4"
                  fill="#14243A"
                  stroke="#D9A441"
                  strokeOpacity=".5"
                />
                <text
                  x="524"
                  y="113"
                  textAnchor="middle"
                  fill="#E9C879"
                  fontSize="10"
                  letterSpacing="1"
                >
                  SIGNAL
                </text>
                <text
                  x="55"
                  y="448"
                  fill="#A7C5D2"
                  fillOpacity=".6"
                  fontSize="9"
                  letterSpacing="2"
                >
                  OBSERVATION
                </text>
                <text
                  x="500"
                  y="448"
                  fill="#A7C5D2"
                  fillOpacity=".6"
                  fontSize="9"
                  letterSpacing="2"
                >
                  INSIGHT →
                </text>
              </svg>
              <div className="visual-equation">
                <span>σ²</span>
                <i>VARIANCE</i>
                <span className="equation-divider" /> <span>μ</span>
                <i>MEAN</i>
              </div>
              <div className="visual-stamp">
                EST. INQUIRY
                <br />
                <strong>∞</strong>
                <br />
                POSSIBILITY
              </div>
            </div>
            <div className="hero-bottom">
              <span>01 — A DEPARTMENT BUILT ON EVIDENCE</span>
              <span>
                SCROLL TO EXPLORE <ArrowDownRight size={15} />
              </span>
            </div>
          </section>

          <section className="intro-strip" id="department">
            <div className="intro-label">
              <span className="section-index">01 / THE DEPARTMENT</span>
              <span className="intro-rule" />
            </div>
            <div className="intro-copy">
              <p className="kicker">
                A discipline. A perspective. A world of possibility.
              </p>
              <h2>
                Numbers tell stories.
                <br />
                <em>Statistics helps us understand them.</em>
              </h2>
              <p className="body-copy">
                The Department of Statistics at the University of Cross River
                State is a home for the study of data, uncertainty and
                evidence-based reasoning. This digital space brings together the
                people, ideas, learning and research that make our academic
                community.
              </p>
              <a className="text-link" href="#academics">
                Get to know our academic world <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="intro-aside">
              <span className="aside-symbol">∑</span>
              <p>From theory to application, from observation to insight.</p>
              <span className="aside-caption">
                THE STATISTICAL WAY OF THINKING
              </span>
            </div>
          </section>

          <section className="focus-section section-pad">
            <div className="section-heading">
              <div>
                <span className="section-index">02 / OUR INTELLECTUAL DNA</span>
                <h2>
                  Think beyond
                  <br />
                  <em>the numbers.</em>
                </h2>
              </div>
              <p>
                Statistical thinking gives us a disciplined way to ask better
                questions, examine evidence and make sense of a complex world.
              </p>
            </div>
            <div className="focus-grid">
              {focusAreas.map((item, i) => {
                const Icon = item.icon;
                return (
                  <article className="focus-item" key={item.title}>
                    <div className="focus-top">
                      <span>0{i + 1}</span>
                      <Icon size={24} strokeWidth={1.4} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="focus-arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="academics-section" id="academics">
            <div className="academics-visual">
              <div className="academics-visual-inner">
                <span className="section-index section-index-light">
                  03 / THE LEARNING EXPERIENCE
                </span>
                <div className="formula-wall">
                  <span>∫</span>
                  <span>∑</span>
                  <span>σ</span>
                  <span>μ</span>
                  <span>λ</span>
                  <span>β</span>
                  <span>∞</span>
                  <span>∂</span>
                  <span>π</span>
                </div>
                <div className="visual-note">
                  THE BEAUTY OF
                  <br />
                  <strong>MATHEMATICAL THINKING.</strong>
                </div>
              </div>
            </div>
            <div className="academics-copy">
              <span className="section-index">
                A FOUNDATION FOR WHAT'S NEXT
              </span>
              <h2>
                Learn with
                <br />
                <em>intention.</em>
              </h2>
              <p className="body-copy">
                A connected academic experience should make it easier to find
                information, engage with learning and keep moving forward.
              </p>
              <div className="learning-list">
                {learningTracks.map(item => {
                  const Icon = item.icon;
                  return (
                    <div className="learning-row" key={item.number}>
                      <span className="learning-number">{item.number}</span>
                      <Icon size={20} />
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                      </div>
                      <ChevronRight size={17} />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="research-section section-pad" id="research">
            <div className="research-heading">
              <div>
                <span className="section-index">04 / RESEARCH & DISCOVERY</span>
                <h2>
                  Questions worth
                  <br />
                  <em>investigating.</em>
                </h2>
              </div>
              <div className="research-aside">
                <span className="research-aside-symbol">⌁</span>
                <p>
                  Research is where curiosity meets method. Explore the ideas,
                  methods and evidence shaping statistical knowledge.
                </p>
              </div>
            </div>
            <div className="research-band">
              <div className="research-band-main">
                <span className="band-kicker">THE RESEARCH ARCHIVE</span>
                <h3>
                  A home for
                  <br />
                  ideas in progress.
                </h3>
                <p>
                  Research projects, theses, seminar papers and scholarly
                  publications will have a searchable home here as the
                  repository is developed.
                </p>
                <a href="#portal" className="button button-dark">
                  Explore the ecosystem <ArrowRight size={16} />
                </a>
              </div>
              <div className="research-topics">
                <span className="band-kicker">FIELDS OF INQUIRY</span>
                <div className="topic-cloud">
                  <span>Applied Statistics</span>
                  <span>Biostatistics</span>
                  <span>Data Science</span>
                  <span>Econometrics</span>
                  <span>Probability</span>
                  <span>Survival Analysis</span>
                  <span>Time Series</span>
                  <span>Statistical Computing</span>
                  <span>Survey Sampling</span>
                  <span>Machine Learning</span>
                </div>
                <div className="topic-foot">
                  A broad discipline. A shared curiosity.
                </div>
              </div>
            </div>
          </section>

          <section className="portal-section" id="portal">
            <div className="portal-inner">
              <div className="portal-heading">
                <span className="section-index section-index-light">
                  05 / ONE COMMUNITY, MANY PERSPECTIVES
                </span>
                <h2>
                  Find your place
                  <br />
                  in <em>STATSPHERE.</em>
                </h2>
                <p>
                  Purpose-built spaces for the people who learn, teach, lead and
                  contribute to our department.
                </p>
              </div>
              <div className="portal-grid">
                <a className="portal-card" href="#student-community">
                  <span className="portal-card-icon">
                    <GraduationCap />
                  </span>
                  <span className="portal-card-label">01 / LEARN</span>
                  <h3>Student space</h3>
                  <p>
                    Academic life, learning resources and a community of peers.
                  </p>
                  <span className="portal-card-link">
                    Explore student experience <ArrowUpRight size={15} />
                  </span>
                </a>
                <a className="portal-card" href="#academics">
                  <span className="portal-card-icon">
                    <BookOpen />
                  </span>
                  <span className="portal-card-label">02 / TEACH</span>
                  <h3>Staff & lecturers</h3>
                  <p>
                    Teaching, research and the work that supports academic life.
                  </p>
                  <span className="portal-card-link">
                    Explore academic spaces <ArrowUpRight size={15} />
                  </span>
                </a>
                <a className="portal-card" href="#department">
                  <span className="portal-card-icon">
                    <ShieldCheck />
                  </span>
                  <span className="portal-card-label">03 / LEAD</span>
                  <h3>Departmental leadership</h3>
                  <p>
                    Information and tools for responsible departmental
                    oversight.
                  </p>
                  <span className="portal-card-link">
                    Explore the department <ArrowUpRight size={15} />
                  </span>
                </a>
              </div>
              <p className="portal-note">
                <Sparkles size={14} /> Secure account access and personalized
                dashboards are part of the next implementation milestone.
              </p>
            </div>
          </section>

          <section className="community-section section-pad" id="community">
            <div className="section-heading">
              <div>
                <span className="section-index">06 / PEOPLE & CONNECTION</span>
                <h2>
                  Better together.
                  <br />
                  <em>Stronger by design.</em>
                </h2>
              </div>
              <p>
                A department is more than its courses. It is a network of
                students, educators, leaders and graduates learning from one
                another.
              </p>
            </div>
            <div className="community-grid">
              {communityLinks.map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    className="community-link"
                    href={item.href}
                    key={item.title}
                  >
                    <span className="community-icon">
                      <Icon size={21} />
                    </span>
                    <span className="community-number">0{i + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="community-arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </a>
                );
              })}
            </div>
            <div className="community-foot" id="student-community">
              <span>ONE DEPARTMENT.</span>
              <span>MANY VOICES.</span>
              <span>SHARED POSSIBILITY.</span>
            </div>
          </section>

          <section className="scholars-section" id="scholars">
            <div className="scholars-mark">
              <span>Σ</span>
              <span className="scholars-orbit" />
            </div>
            <div className="scholars-copy">
              <span className="section-index section-index-light">
                07 / A CULTURE OF EXCELLENCE
              </span>
              <h2>
                Celebrate the
                <br />
                <em>work behind the result.</em>
              </h2>
              <p>
                The Statistics Scholars space is designed to recognize academic
                distinction, improvement and meaningful contribution. Public
                recognition will be based only on approved records and student
                consent.
              </p>
              <a href="#portal" className="button button-outline-light">
                Discover the vision <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="scholars-side">
              <span className="scholars-side-top">EXCELLENCE IS A JOURNEY</span>
              <span className="scholars-big">∴</span>
              <span className="scholars-side-bottom">
                CURIOSITY → DISCIPLINE → DISCOVERY
              </span>
            </div>
          </section>

          <section className="alumni-section section-pad" id="alumni">
            <div className="alumni-copy">
              <span className="section-index">08 / BEYOND GRADUATION</span>
              <h2>
                Once a part
                <br />
                of us, <em>always connected.</em>
              </h2>
              <p className="body-copy">
                The Statistics Alumni Connect vision is to bring graduates
                together, celebrate their journeys and create pathways for
                mentorship, opportunity and departmental development.
              </p>
              <a className="text-link" href="#newsletter">
                Stay connected <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="alumni-graphic">
              <div className="alumni-ring ring-a" />
              <div className="alumni-ring ring-b" />
              <div className="alumni-ring ring-c" />
              <span className="alumni-center">
                S<span>∞</span>
              </span>
              <span className="alumni-node node-a">LEARN</span>
              <span className="alumni-node node-b">GROW</span>
              <span className="alumni-node node-c">GIVE BACK</span>
              <span className="alumni-caption">
                A LIFELONG ACADEMIC CONNECTION
              </span>
            </div>
          </section>

          <section className="newsletter-section" id="newsletter">
            <div className="newsletter-inner">
              <div>
                <span className="section-index section-index-light">
                  09 / KEEP IN TOUCH
                </span>
                <h2>
                  Stay curious.
                  <br />
                  <em>Stay connected.</em>
                </h2>
                <p>
                  Receive departmental news, academic updates and announcements.
                  Subscribe only if you want to hear from us.
                </p>
              </div>
              <form className="newsletter-form" onSubmit={submitNewsletter}>
                <label htmlFor="subscriber-name">
                  Your name <span>(optional)</span>
                </label>
                <input
                  id="subscriber-name"
                  value={subscriberName}
                  onChange={e => setSubscriberName(e.target.value)}
                  placeholder="How should we address you?"
                  maxLength={100}
                />
                <label htmlFor="subscriber-email">Email address</label>
                <div className="email-field">
                  <Mail size={17} />
                  <input
                    id="subscriber-email"
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <label className="consent-label">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={e => setConsent(e.target.checked)}
                  />
                  <span>
                    I agree to receive departmental email updates. I can opt out
                    later.
                  </span>
                </label>
                <button
                  className="button button-teal newsletter-submit"
                  type="submit"
                  disabled={newsletterState === 'loading'}
                >
                  {newsletterState === 'loading'
                    ? 'Submitting…'
                    : 'Subscribe to updates'}{' '}
                  <ArrowRight size={16} />
                </button>
                {newsletterMessage && (
                  <p
                    className={
                      newsletterState === 'success'
                        ? 'form-message success'
                        : 'form-message error'
                    }
                    role="status"
                  >
                    {newsletterState === 'success' && (
                      <CheckCircle2 size={16} />
                    )}
                    {newsletterMessage}
                  </p>
                )}
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand brand-footer" href="#home">
                <span className="brand-mark">
                  <Sigma size={25} />
                </span>
                <span className="brand-copy">
                  <strong>STATSPHERE</strong>
                  <small>DEPARTMENT OF STATISTICS</small>
                </span>
              </a>
              <p>
                The digital home of statistical learning, research and community
                at the University of Cross River State.
              </p>
            </div>
            <div className="footer-column">
              <span>EXPLORE</span>
              <a href="#department">The department</a>
              <a href="#academics">Academics</a>
              <a href="#research">Research</a>
              <a href="#community">Community</a>
            </div>
            <div className="footer-column">
              <span>CONNECT</span>
              <a href="#leadership">Student leadership</a>
              <a href="#scholars">Statistics Scholars</a>
              <a href="#alumni">Alumni network</a>
              <a href="#newsletter">Department updates</a>
            </div>
            <div className="footer-column">
              <span>INSTITUTION</span>
              <p>University of Cross River State</p>
              <p>Faculty of Physical Sciences</p>
              <p>Calabar, Cross River State, Nigeria</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} STATSPHERE · DEPARTMENT OF STATISTICS
            </span>
            <span>LEARN. DISCOVER. ANALYSE. CONNECT. INNOVATE.</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </footer>
      </div>
    </>
  );
}
