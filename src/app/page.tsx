import './portfolio.css'

// Every app listed here answered 200 on the VPS (checked 2026-12-24). cuebridge does not answer and is left out.
const APPS = [
  { id: 'dj-library-sync', line: 'moves playlists, cue points and\u00a0loops between DJ\u00a0libraries' },
  { id: 'video-editor', line: 'syncs several cameras to mastered audio and\u00a0renders the\u00a0cut' },
  { id: 'music-fix', line: 'checks and repairs music files, files stay on\u00a0this computer' },
  { id: 'audio-mastering', line: 'masters DJ set recordings to\u00a0a\u00a0fixed loudness, no\u00a0fades' },
  { id: 'music-scout', line: 'finds library tracks that fit a seed playlist by\u00a0BPM and\u00a0key' },
  { id: 'playlist-editor', line: 'read-only view of playlists and track chapters' },
  { id: 'composer', line: 'writes beats, basslines and melodies in\u00a0the browser, with export' },
  { id: 'dj-coach', line: 'DJ practice with lessons and scored feedback (in progress)' },
  { id: 'breath', line: 'guided breathing rounds with a timer' },
  { id: 'design-lab', line: 'gallery of UI effects and components' },
  {
    id: 'land-of-machala',
    line: 'living-world game in\u00a0the browser: places, people, time and\u00a03D\u00a0scenes',
  },
] as const

export default function HomePage() {
  return (
    <>
      <header id='top' className='app-bar'>
        <nav className='app-bar__crumbs' aria-label='breadcrumb'>
          {/* href='#' : the sticky app bar is already in view at the top, so '#top' would not scroll */}
          <a href='#'>lowcash.dev</a>
          <span className='app-bar__sep' aria-hidden='true'>
            /
          </span>
          <span aria-current='page'>home</span>
        </nav>
        <nav className='app-bar__nav' aria-label='main'>
          <a href='#apps'>apps</a>
          <a href='#work'>work</a>
          <a href='#contact'>contact</a>
        </nav>
      </header>

      <main id='main-content' className='pf-page'>
        <section className='pf-hero' aria-labelledby='hero-h'>
          <h1 id='hero-h'>Lukáš Machala</h1>
          <p className='pf-hero__line'>
            Software engineer: I take web apps, data pipelines and&nbsp;media tools from&nbsp;idea to&nbsp;production.
          </p>
          <p className='pf-hero__actions'>
            <a className='pf-btn pf-btn--primary' href='#apps'>
              apps
            </a>
            <a className='pf-btn' href='#contact'>
              contact
            </a>
          </p>
        </section>

        <section id='apps' className='pf-section' aria-labelledby='apps-h'>
          <h2 id='apps-h'>apps</h2>
          <ul className='pf-apps'>
            {APPS.map((app) => (
              <li key={app.id} className='pf-app'>
                <h3 className='pf-app__name'>{app.id}</h3>
                <p className='pf-app__line'>{app.line}</p>
                <a className='pf-app__open' href={`https://${app.id}.132-226-195-7.sslip.io/`}>
                  open&nbsp;↗
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id='work' className='pf-section' aria-labelledby='work-h'>
          <h2 id='work-h'>work</h2>
          <ul className='pf-projects'>
            <li className='pf-project'>
              <h3>Client websites</h3>
              <p>
                Booking and&nbsp;information sites for&nbsp;a&nbsp;yacht service, a&nbsp;therapy studio
                and&nbsp;a&nbsp;glassblowing studio.
              </p>
              <p className='pf-project__meta'>TypeScript · Next.js · Tailwind CSS · PostgreSQL</p>
              <div className='pf-project__shots'>
                <a href='https://pinkladyphuket.com/'>
                  <img
                    src='/work/pink-lady-yachting.webp'
                    alt='Pink Lady Yachting home page'
                    width={960}
                    height={600}
                  />
                  <span>Pink Lady Yachting</span>
                </a>
                <a href='https://pohlazenipoteleadusi.cz/'>
                  <img
                    src='/work/pohlazeni-po-tele-a-dusi.webp'
                    alt='Pohlazení po těle a duši home page'
                    width={960}
                    height={600}
                  />
                  <span>Pohlazení po těle a duši</span>
                </a>
                <a href='https://akce.zivesklo.cz/'>
                  <img src='/work/zivesklo.webp' alt='Živé Sklo home page' width={960} height={600} />
                  <span>Živé Sklo</span>
                </a>
              </div>
            </li>
            <li className='pf-project'>
              <h3>Quantitative trading engine</h3>
              <p>Event-driven framework for&nbsp;crypto market data, feature engineering and&nbsp;backtesting.</p>
              <p className='pf-project__meta'>Python · data pipelines · time-series · machine learning</p>
            </li>
            <li className='pf-project'>
              <h3>Collaborative AR system</h3>
              <p>
                Video-based spatial tracking and annotation sync for several users, on optical flow. Master&apos;s
                thesis.
              </p>
              <p className='pf-project__meta'>
                C++ · OpenCV · OpenGL · <a href='https://youtu.be/8PpEFLIw7TY'>demo video</a>
              </p>
            </li>
          </ul>
        </section>

        <section className='pf-section pf-about' aria-labelledby='about-h'>
          <h2 id='about-h'>about</h2>
          <p>
            Four years on 2D web games and Next.js admin dashboards, three years on ASP.NET MVC CRM platforms. Ing. in
            computer graphics and augmented reality, VŠB – Technical University of Ostrava (2020).
          </p>
          <p>
            I build with AI agents: every task gets a&nbsp;written brief and an acceptance check before an agent touches
            the code. Off duty I mix drum &amp; bass on <a href='https://youtube.com/@ltdlowcash'>lowcash</a>.
          </p>
        </section>

        <section id='contact' className='pf-section pf-contact' aria-labelledby='contact-h'>
          <h2 id='contact-h'>contact</h2>
          <p className='pf-contact__links'>
            <a href='mailto:lukas.lowcash@gmail.com'>lukas.lowcash@gmail.com</a>
            <a href='https://github.com/lowcash'>GitHub</a>
            <a href='https://linkedin.com/in/lukáš-machala-00549114a'>LinkedIn</a>
          </p>
        </section>
      </main>
    </>
  )
}
