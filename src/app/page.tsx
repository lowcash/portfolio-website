import { formatTypography } from '@/lib/prevent-widows'

import { HomeMotion } from '@/components/features/home-motion'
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
  { id: 'composer', name: 'Composer', line: 'Writes beats, basslines and melodies, with export.', wide: true },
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
    wide: true,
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

const cardClass = (kind: string, wide?: boolean) => `pf-card ${kind}${wide ? ' pf-card--wide' : ''}`

function AppCard({ app }: { app: App }) {
  return (
    <li className={cardClass('pf-app', app.wide)} data-r>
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

/** One section of the page: the heading stays in the left column, the content runs in the right one. */
function Section({
  id,
  heading,
  kind,
  children,
}: {
  id: string
  heading: string
  kind?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={kind ? `pf-sec pf-sec--${kind}` : 'pf-sec'} aria-labelledby={`${id}-h`}>
      <div className='pf-side'>
        <h2 id={`${id}-h`}>{formatTypography(heading)}</h2>
      </div>
      {children}
    </section>
  )
}

export default function HomePage() {
  return (
    <div className='pf-frame'>
      <HomeMotion />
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
          <p>{formatTypography('Software engineer: web apps, data pipelines, tools for audio and video')}</p>
        </header>

        <div id='apps'>
          <section className='pf-app pf-lead' aria-label='Land of Machala'>
            <div className='pf-plate'>
              <img
                src='/work/apps/land-of-machala.webp'
                srcSet='/work/apps/land-of-machala-1240.webp 1240w, /work/apps/land-of-machala.webp 2480w'
                // on a phone the upright crop shows the picture about 266vw wide
                sizes='(max-width: 760px) 266vw, 100vw'
                alt='A villager on a lane in front of timber-framed houses'
                width={2480}
                height={1350}
                fetchPriority='high'
              />
            </div>
            <div className='pf-grid pf-lead__cap'>
              <h3>
                <a href={appUrl('land-of-machala')}>Land of Machala</a>
              </h3>
              <p>{formatTypography('A photorealistic village to walk around in the browser')}</p>
            </div>
          </section>

          <Section id='library' heading='DJ and music library' kind='library'>
            <ul className='pf-cards'>
              {LIBRARY.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </ul>
          </Section>

          <Section id='production' heading='Audio and video production' kind='production'>
            <ul className='pf-cards'>
              {PRODUCTION.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </ul>
          </Section>

          <Section id='other' heading='Research and other' kind='other'>
            <ul className='pf-cards'>
              <li className='pf-card pf-card--wide' data-r>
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
          </Section>
        </div>

        <Section id='work' heading='Work'>
          <ul className='pf-cards'>
            {CLIENTS.map((client) => (
              <li key={client.href} className={cardClass('pf-client', client.wide)} data-r>
                <div className='pf-plate pf-plate--photo'>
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
                    {formatTypography(client.name)}
                  </a>
                </h3>
                <p>{client.line}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id='about' heading='About' kind='about'>
          <div className='pf-facts'>
            <div data-r>
              <h3>Work</h3>
              <p>
                {formatTypography(
                  'Four years on 2D web games and Next.js admin dashboards, three years on ASP.NET MVC CRM platforms',
                )}
              </p>
            </div>
            <div data-r>
              <h3>Education</h3>
              <p>
                {formatTypography(
                  'Computer graphics at VŠB – Technical University of Ostrava (Bc.\u00A02017, Ing.\u00A02020)',
                )}
              </p>
            </div>
            <div data-r>
              <h3>Thesis project</h3>
              <p>
                {formatTypography('A collaborative AR system in C++ and OpenCV, ')}
                <a href='https://youtu.be/8PpEFLIw7TY'>{'demo\u00A0video'}</a>
              </p>
            </div>
            <div data-r>
              <h3>Music</h3>
              <p>
                {formatTypography('Off duty: drum & bass as ')}
                <a href='https://www.youtube.com/@LTDLowcash'>lowcash</a>
              </p>
            </div>
          </div>
        </Section>

        <Section id='contact' heading='Contact' kind='contact'>
          <p className='pf-links'>
            <a href='https://github.com/lowcash'>GitHub</a>
          </p>
          <p className='pf-mailrow' data-r>
            <a className='pf-mail' href='mailto:lukas.lowcash@gmail.com'>
              lukas.lowcash@gmail.com
            </a>
          </p>
        </Section>
      </main>
    </div>
  )
}
