import './portfolio.css'

const APP_BASE = 'https://dj-library-sync.132-226-195-7.sslip.io'

export default function HomePage() {
  return (
    <>
      <header className='app-bar' aria-label='lowcash.dev'>
        <nav className='app-bar__crumbs' aria-label='breadcrumb'>
          <a href='#top'>lowcash.dev</a>
          <span className='app-bar__sep' aria-hidden='true'>
            /
          </span>
          <span className='app-bar__current' aria-current='page'>
            home
          </span>
        </nav>
        <div className='app-bar__actions'>
          <a href='#work'>work</a>
          <a href='#apps'>apps</a>
          <a href='#contact'>contact</a>
        </div>
      </header>
      <main id='top' className='app-content'>
        <div className='pf-main'>
          <section className='pf-hero' aria-labelledby='hero-h'>
            <p className='pf-hey'>hey, I&apos;m</p>
            <h1 id='hero-h'>Lukáš Machala</h1>
            <p className='pf-role'>
              software engineer who takes a&nbsp;product from idea to&nbsp;production: web&nbsp;apps, data pipelines and&nbsp;media&nbsp;tools
            </p>
            <p className='pf-actions'>
              <a className='pf-btn pf-btn--primary' href='#work'>
                see&nbsp;work
              </a>
              <a className='pf-btn' href='#contact'>
                contact
              </a>
            </p>
          </section>

          <section id='work' className='pf-section' aria-labelledby='work-h'>
            <h2 id='work-h'>work</h2>
            <article className='pf-feature'>
              <h3>client web&nbsp;platforms</h3>
              <p className='pf-lead'>web&nbsp;platforms for&nbsp;clients in&nbsp;yachting, wellness and&nbsp;events</p>
              <div className='pf-shots'>
                <a className='pf-shot' href='https://pinkladyphuket.com/'>
                  <img src='/work/pink-lady-yachting.webp' alt='Pink Lady Yachting home page' width={960} height={600} />
                  <b>Pink Lady Yachting</b>
                  <span>yacht clearance and&nbsp;support in&nbsp;Thailand</span>
                </a>
                <a className='pf-shot' href='https://pohlazenipoteleadusi.cz/'>
                  <img
                    src='/work/pohlazeni-po-tele-a-dusi.webp'
                    alt='Pohlazení po&nbsp;těle a&nbsp;duši home page'
                    width={960}
                    height={600}
                  />
                  <b>Pohlazení po&nbsp;těle a&nbsp;duši</b>
                  <span>booking for&nbsp;a&nbsp;therapy studio</span>
                </a>
                <a className='pf-shot' href='https://akce.zivesklo.cz/'>
                  <img src='/work/zivesklo.webp' alt='Živé Sklo home page' width={960} height={600} />
                  <b>Živé Sklo</b>
                  <span>booking for&nbsp;live glassblowing shows</span>
                </a>
              </div>
              <dl className='pf-rows'>
                <div>
                  <dt>problem</dt>
                  <dd>clients in&nbsp;yachting, wellness and&nbsp;events need a&nbsp;site where people book or&nbsp;get support</dd>
                </div>
                <div>
                  <dt>what I did</dt>
                  <dd>built the&nbsp;sites with TypeScript, Next.js, Tailwind CSS and&nbsp;PostgreSQL</dd>
                </div>
                <div>
                  <dt>result</dt>
                  <dd>three sites online: Pink Lady Yachting, Pohlazení po&nbsp;těle a&nbsp;duši and Živé Sklo</dd>
                </div>
              </dl>
              <p className='pf-tags'>client work · TypeScript · Next.js · Tailwind CSS&nbsp;· PostgreSQL</p>
            </article>
            <article className='pf-feature'>
              <h3>quantitative trading engine</h3>
              <p className='pf-lead'>event-driven framework for&nbsp;crypto market data, feature engineering and&nbsp;backtesting</p>
              <dl className='pf-rows'>
                <div>
                  <dt>problem</dt>
                  <dd>crypto market data needs feature engineering and&nbsp;backtesting</dd>
                </div>
                <div>
                  <dt>what I did</dt>
                  <dd>built the&nbsp;event-driven framework in&nbsp;Python on data pipelines, time-series and&nbsp;machine learning</dd>
                </div>
              </dl>
              <p className='pf-tags'>Python · Data Pipelines · Time-Series · Machine Learning</p>
            </article>
            <article className='pf-feature'>
              <h3>collaborative AR&nbsp;system</h3>
              <p className='pf-lead'>
                video-based spatial tracking and&nbsp;annotation sync for&nbsp;several users, built on&nbsp;optical flow
              </p>
              <dl className='pf-rows'>
                <div>
                  <dt>problem</dt>
                  <dd>several users need annotations that stay in&nbsp;sync on&nbsp;the&nbsp;same video</dd>
                </div>
                <div>
                  <dt>what I did</dt>
                  <dd>video-based spatial tracking on&nbsp;optical flow, in&nbsp;C++ with OpenCV and&nbsp;OpenGL</dd>
                </div>
                <div>
                  <dt>result</dt>
                  <dd>master&apos;s thesis with a&nbsp;demo video</dd>
                </div>
              </dl>
              <p className='pf-tags'>
                C++ · OpenCV · Computer Vision · OpenGL · <a href='https://youtu.be/8PpEFLIw7TY'>watch demo video</a>
              </p>
            </article>
            <h3 className='pf-more-h'>more work</h3>
            <ul className='pf-more'>
              <li>
                <b className='pf-more__name'>Initial D&nbsp;Racing</b>
                <span className='pf-more__line'>
                  hiring sample in&nbsp;Phaser: an&nbsp;endless road, lane traffic and&nbsp;a&nbsp;high score to&nbsp;chase
                </span>
                <span className='pf-tags'>
                  TypeScript · Phaser 3&nbsp;· <a href='https://lowcash.github.io/initial-d/'>play game</a>
                </span>
              </li>
            </ul>
          </section>

          <section id='agents' className='pf-section' aria-labelledby='agents-h'>
            <h2 id='agents-h'>work with AI&nbsp;agents</h2>
            <article className='pf-item'>
              <h3>agents build, I&nbsp;decide and&nbsp;verify</h3>
              <p className='pf-lead'>
                every task gets a&nbsp;written brief and&nbsp;an&nbsp;acceptance check before an&nbsp;agent touches the&nbsp;code
              </p>
              <ul className='pf-list'>
                <li>my own local panel for&nbsp;sessions, usage and&nbsp;cost, with coordination between parallel agents</li>
                <li>automated UI&nbsp;gate: real browser screenshots and&nbsp;layout rules before a&nbsp;deploy</li>
                <li>each task goes to&nbsp;the&nbsp;smallest model that can do&nbsp;it</li>
              </ul>
              <p className='pf-tags'>Claude Code · subagents · hooks · Node.js · Playwright</p>
            </article>
          </section>

          <section id='experience' className='pf-section' aria-labelledby='experience-h'>
            <h2 id='experience-h'>experience</h2>
            <article className='pf-item'>
              <h3>web&nbsp;games &amp; admin dashboards</h3>
              <p className='pf-meta'>4&nbsp;years</p>
              <p className='pf-lead'>built 2D&nbsp;web&nbsp;game mechanics and&nbsp;Next.js admin dashboards with role-based access</p>
              <p className='pf-tags'>TypeScript · Next.js · React · Phaser · Canvas</p>
            </article>
            <article className='pf-item'>
              <h3>CRM&nbsp;&amp; client management systems</h3>
              <p className='pf-meta'>part-time, 3&nbsp;years</p>
              <p className='pf-lead'>
                contributed to&nbsp;ASP.NET MVC&nbsp;CRM&nbsp;platforms with Razor views and&nbsp;internal API&nbsp;endpoints
              </p>
              <p className='pf-tags'>C# · .NET · ASP.NET MVC&nbsp;· SQL&nbsp;· REST APIs</p>
            </article>
            <p className='pf-note'>
              when not&nbsp;writing software, I&nbsp;mix&nbsp;drum &amp; bass sets&nbsp;on{' '}
              <a href='https://youtube.com/@ltdlowcash'>lowcash</a>
            </p>
          </section>

          <section id='education' className='pf-section' aria-labelledby='education-h'>
            <h2 id='education-h'>education</h2>
            <article className='pf-item'>
              <h3>VŠB&nbsp;– Technical University of&nbsp;Ostrava</h3>
              <dl className='pf-degrees'>
                <div>
                  <dt>master&apos;s&nbsp;degree (Ing.), 2017–2020</dt>
                  <dd>computer graphics &amp; augmented reality</dd>
                </div>
                <div>
                  <dt>bachelor&apos;s&nbsp;degree (Bc.), 2013–2017</dt>
                  <dd>computer graphics &amp; game development</dd>
                </div>
              </dl>
            </article>
          </section>

          <section id='skills' className='pf-section' aria-labelledby='skills-h'>
            <h2 id='skills-h'>skills</h2>
            <div className='pf-skills'>
              <div className='pf-skill'>
                <h3>web</h3>
                <p>TypeScript · JavaScript · Next.js · React · HTML and&nbsp;CSS&nbsp;· Tailwind CSS&nbsp;· Canvas</p>
              </div>
              <div className='pf-skill'>
                <h3>data</h3>
                <p>Python · numpy · PostgreSQL · SQL&nbsp;· time-series · data pipelines · backtesting</p>
              </div>
              <div className='pf-skill'>
                <h3>graphics and&nbsp;3d</h3>
                <p>C++ · OpenGL · OpenCV · computer vision · augmented reality · computer graphics</p>
              </div>
              <div className='pf-skill'>
                <h3>tools and&nbsp;automation</h3>
                <p>Node.js · Electron · ffmpeg · REST APIs · C# and&nbsp;.NET · Claude Code · scripted pipelines</p>
              </div>
            </div>
          </section>

          <section id='apps' className='pf-section' aria-labelledby='apps-h'>
            <h2 id='apps-h'>apps</h2>
            <div className='pf-cards'>
              <article className='pf-card'>
                <div className='pf-card__body'>
                  <h3>
                    <a className='pf-card__link' href={`${APP_BASE}/`}>
                      dj-library-sync
                    </a>
                  </h3>
                  <p>moves playlists, cue&nbsp;points and&nbsp;loops between DJ&nbsp;libraries</p>
                  <div className='pf-dl'>
                    <span className='pf-dl__label'>download</span>
                    <a href={`${APP_BASE}/download/dj-library-sync-macos-arm64.zip`} aria-label='download, mac M1+'>
                      mac&nbsp;M1+
                    </a>
                    <a href={`${APP_BASE}/download/dj-library-sync-macos-x64.zip`} aria-label='download, mac Intel'>
                      mac&nbsp;Intel
                    </a>
                    <a href={`${APP_BASE}/download/dj-library-sync-windows-x64.exe`} aria-label='download, windows'>
                      windows
                    </a>
                    <a href={`${APP_BASE}/download/dj-library-sync-cli.zip`} aria-label='download, cli'>
                      cli
                    </a>
                  </div>
                </div>
                <span className='pf-card__open' aria-hidden='true'>
                  open ↗
                </span>
              </article>
              <article className='pf-card'>
                <div className='pf-card__body'>
                  <h3>
                    <a className='pf-card__link' href='https://video-editor.132-226-195-7.sslip.io/'>
                      video-editor
                    </a>
                  </h3>
                  <p>syncs several cameras to&nbsp;mastered audio and&nbsp;renders</p>
                </div>
                <span className='pf-card__open' aria-hidden='true'>
                  open ↗
                </span>
              </article>
              <article className='pf-card'>
                <div className='pf-card__body'>
                  <h3>
                    <a className='pf-card__link' href='https://music-fix.132-226-195-7.sslip.io/'>
                      music-fix
                    </a>
                  </h3>
                  <p>checks and&nbsp;repairs music files, files stay on&nbsp;this computer</p>
                </div>
                <span className='pf-card__open' aria-hidden='true'>
                  open ↗
                </span>
              </article>
              <article className='pf-card'>
                <div className='pf-card__body'>
                  <h3>land-of-machala</h3>
                  <p>living-world game in&nbsp;the&nbsp;browser: places, people, time and&nbsp;3D&nbsp;scenes</p>
                </div>
              </article>
            </div>
          </section>

          <section id='contact' className='pf-section pf-section--last' aria-labelledby='contact-h'>
            <h2 id='contact-h'>contact</h2>
            <div className='pf-links'>
              <a href='mailto:lukas.lowcash@gmail.com'>lukas.lowcash@gmail.com</a>
              <a href='https://github.com/lowcash'>GitHub</a>
              <a href='https://linkedin.com/in/lukáš-machala-00549114a'>LinkedIn</a>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
