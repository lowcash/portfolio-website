import { formatTypography } from '@/lib/prevent-widows'

import { ResearchDiagram } from '@/components/features/research-diagram'
import { ThemeToggle } from '@/components/features/theme-toggle'

import './portfolio.css'

type App = { id: string; name: string; line: string; wide?: boolean }

// Every app listed here answered 200 on the VPS (checked 2026-12-24). cuebridge does not answer and is left out.
const appUrl = (id: string) => `https://${id}.132-226-195-7.sslip.io/`

const LIBRARY: App[] = [
  {
    id: 'dj-library-sync',
    name: 'DJ Library Sync',
    line: 'Moves playlists, cue points and loops between DJ libraries.',
    wide: true,
  },
  { id: 'music-fix', name: 'Music Fix', line: 'Checks and repairs music files on your own computer.' },
  { id: 'playlist-editor', name: 'Playlist Editor', line: 'Shows playlists and track chapters, read-only.' },
  { id: 'music-scout', name: 'Music Scout', line: 'Finds tracks that fit a seed playlist by BPM and key.' },
  { id: 'dj-coach', name: 'DJ Coach', line: 'DJ lessons with scored feedback. In progress.' },
]

const PRODUCTION: App[] = [
  { id: 'composer', name: 'Composer', line: 'Writes beats, basslines and melodies, with export.' },
  { id: 'audio-mastering', name: 'Audio Mastering', line: 'Masters DJ set recordings to a fixed loudness.' },
  { id: 'video-editor', name: 'Video Editor', line: 'Syncs several cameras to the audio and renders the cut.' },
]

const OTHER: App[] = [
  { id: 'breath', name: 'Breath', line: 'Guided breathing rounds with a timer.' },
  { id: 'design-lab', name: 'Design Lab', line: 'Gallery of UI effects and components.' },
]

const CLIENTS = [
  {
    name: 'Pink Lady Yachting',
    line: 'Yacht service',
    href: 'https://pinkladyphuket.com/',
    shot: 'pink-lady-yachting',
  },
  {
    name: 'Pohlazení po těle a duši',
    line: 'Therapy studio',
    href: 'https://pohlazenipoteleadusi.cz/',
    shot: 'pohlazeni-po-tele-a-dusi',
    lang: 'cs',
  },
  {
    name: 'Živé Sklo',
    line: 'Glassblowing studio',
    href: 'https://akce.zivesklo.cz/',
    shot: 'zivesklo',
    lang: 'cs',
  },
]

function AppCard({ app }: { app: App }) {
  return (
    <li className={app.wide ? 'pf-card pf-app pf-card--wide' : 'pf-card pf-app'}>
      <div className='pf-plate pf-plate--app'>
        <img src={`/work/apps/${app.id}.webp`} alt={`${app.name} screen`} width={640} height={400} loading='lazy' />
      </div>
      <h3>
        <a href={appUrl(app.id)}>{app.name}</a>
      </h3>
      <p>{formatTypography(app.line)}</p>
    </li>
  )
}

export default function HomePage() {
  return (
    <div className='pf-frame'>
      <nav id='top' className='pf-bar' aria-label='main'>
        <a href='#apps'>Apps</a>
        <a href='#work'>Work</a>
        <a href='#about'>About</a>
        <a href='#contact'>Contact</a>
        <ThemeToggle />
      </nav>

      <main id='main-content'>
        <header className='pf-grid pf-hero'>
          <h1>Lukáš Machala</h1>
          <p>
            {formatTypography('Software engineer. I build web apps, data pipelines, and tools for audio and video.')}
          </p>
        </header>

        <div id='apps'>
          <section className='pf-group' aria-labelledby='g-world'>
            <h2 id='g-world'>World simulation</h2>
            <ul className='pf-grid'>
              <li className='pf-app pf-lead'>
                <div className='pf-plate'>
                  <img
                    src='/work/apps/land-of-machala.webp'
                    srcSet='/work/apps/land-of-machala-1240.webp 1240w, /work/apps/land-of-machala.webp 2480w'
                    // on a phone the square crop shows the picture about 185vw wide
                    sizes='(max-width: 760px) 185vw, 66vw'
                    alt='A villager on a lane in front of timber-framed houses'
                    width={2480}
                    height={1350}
                    fetchPriority='high'
                  />
                </div>
                <div>
                  <h3>
                    <a href={appUrl('land-of-machala')}>Land of Machala</a>
                  </h3>
                  <p>
                    {formatTypography(
                      'A photorealistic world environment and simulation in the browser: places, people and time.',
                    )}
                  </p>
                </div>
              </li>
            </ul>
          </section>

          <section className='pf-group pf-group--library' aria-labelledby='g-library'>
            <h2 id='g-library'>DJ and music library</h2>
            <ul className='pf-grid'>
              {LIBRARY.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </ul>
          </section>

          <section className='pf-group pf-group--production' aria-labelledby='g-production'>
            <h2 id='g-production'>Audio and video production</h2>
            <ul className='pf-grid'>
              {PRODUCTION.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </ul>
          </section>

          <section className='pf-group pf-group--other' aria-labelledby='g-other'>
            <h2 id='g-other'>Research and other</h2>
            <ul className='pf-grid'>
              <li className='pf-card'>
                <div className='pf-plate'>
                  <ResearchDiagram />
                </div>
                <h3>Trading research</h3>
                <p>
                  {formatTypography('Python lab that tests crypto market hypotheses. Research only, no live trading.')}
                </p>
              </li>
              {OTHER.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </ul>
          </section>
        </div>

        <section id='work' className='pf-block' aria-labelledby='work-h'>
          <h2 id='work-h'>Work</h2>
          <ul className='pf-grid'>
            {CLIENTS.map((client) => (
              <li key={client.href} className='pf-card pf-client'>
                <div className='pf-plate'>
                  <img
                    src={`/work/${client.shot}.webp`}
                    alt={`${client.name} home page`}
                    width={960}
                    height={600}
                    loading='lazy'
                  />
                </div>
                <h3>
                  <a href={client.href} lang={client.lang}>
                    {client.name}
                  </a>
                </h3>
                <p>{client.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id='about' className='pf-grid pf-block pf-about' aria-labelledby='about-h'>
          <h2 id='about-h'>About</h2>
          <p>
            {formatTypography(
              'Four years on 2D web games and Next.js admin dashboards, three years on ASP.NET MVC CRM platforms.',
            )}
          </p>
          <p>
            {formatTypography(
              'I also study quantitative trading and build research systems for it: market data collection, cost models and backtests. Each hypothesis is written down before it is tested, and rejected ones stay on record.',
            )}
          </p>
          <p>
            {formatTypography(
              'I build with AI agents: every task gets a written brief and an acceptance check before an agent touches the code. Off duty I mix drum & bass as ',
            )}
            <a href='https://youtube.com/@ltdlowcash'>lowcash</a>.
          </p>
          <p className='pf-about__edu'>
            {formatTypography(
              'Studied computer graphics at VŠB – Technical University of Ostrava (Bc. 2017, Ing. 2020). Thesis: a collaborative AR system in C++ and OpenCV, ',
            )}
            <a href='https://youtu.be/8PpEFLIw7TY'>demo video</a>.
          </p>
        </section>

        <section id='contact' className='pf-block pf-contact' aria-labelledby='contact-h'>
          <h2 id='contact-h'>Contact</h2>
          <div className='pf-grid pf-contact__row'>
            <p>
              <a className='pf-mail' href='mailto:lukas.lowcash@gmail.com'>
                lukas.lowcash@gmail.com
              </a>
            </p>
            <p className='pf-contact__links'>
              <a href='https://github.com/lowcash'>GitHub</a>
              <a href='https://linkedin.com/in/lukáš-machala-00549114a'>LinkedIn</a>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
