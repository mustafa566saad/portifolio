import { Contact } from './contact'
import { Header } from './header'
import { Hero } from './hero'
import { Icon, Symbols } from './icons'
import { ScrollEffects } from './scroll-effects'

const projects = [
  {
    name: 'Eleven Academy',
    description: 'I built the backend for enrollment, attendance and payments across Arabic and English portals. When a student makes a partial payment, the system settles the oldest installment first.',
    result: '200 REST endpoints · 750+ automated tests',
    stack: ['.NET 10', 'SQL Server', 'Next.js', 'Testcontainers'],
    links: [
      ['Live demo', 'https://eleven-academy-front-end.elevenacademy11m.workers.dev/en'],
      ['GitHub', 'https://github.com/mustafa566saad/Eleven_Academy'],
    ],
  },
  {
    name: 'Hirable',
    description: 'I built a mock interview service that uses Gemini to give developers feedback on their answers. Employers can screen candidates by skill while their identities stay hidden.',
    result: '52 REST endpoints · 31 automated tests',
    stack: ['.NET 10', 'CQRS', 'Redis', 'AWS SES'],
    links: [['Ask about Hirable', 'mailto:m.msaad566j@gmail.com?subject=Hirable%20project']],
  },
  {
    name: 'E-Commerce API',
    description: 'I built cart and checkout workflows with role-based access and database transactions. I cached frequent queries in Redis and memory to cut the load on SQL Server.',
    result: '60% fewer database queries · Responses under 100 ms',
    stack: ['C#', 'ASP.NET Core', 'SQL Server', 'Redis'],
    links: [['GitHub', 'https://github.com/mustafa566saad/E-Commerce']],
  },
]

const skills = [
  ['Languages & backend', ['C#', 'C++', 'SQL', 'Java', '.NET 10', 'ASP.NET Core', 'EF Core', 'LINQ', 'MediatR', 'FluentValidation']],
  ['Architecture & APIs', ['Clean Architecture', 'Modular monoliths', 'CQRS', 'Domain-driven design', 'REST', 'gRPC', 'RabbitMQ', 'OpenAPI', 'JWT', 'Role-based access control']],
  ['Data & infrastructure', ['SQL Server', 'Query optimization', 'Redis', 'AWS S3', 'AWS SES', 'AWS SNS', 'AWS SQS', 'Docker', 'Docker Compose', 'GitHub Actions']],
  ['Testing & observability', ['xUnit', 'Testcontainers', 'FluentAssertions', 'NSubstitute', 'Serilog', 'Postman']],
] as const

function About() {
  return (
    <section id="about" className="content bio" aria-labelledby="about-title">
      <div className="photo">
        <img src="/about.webp" width="1254" height="1254" alt="Mustafa Saad in a navy blazer" loading="lazy" />
      </div>
      <div>
        <h2 id="about-title">About me</h2>
        <p>I’m Mustafa, a software engineer in Egypt. I build .NET backends and experiment with motion on the web.</p>
        <p>At Eleven Academy, I work on questions like what happens to a student’s access after a refund. I run integration tests against real SQL Server instances to catch mistakes before students do.</p>
        <p>I study Information Systems at Damanhour University and expect to graduate in June 2027. I also lead competitive programming training at ICPC Damanhour.</p>
        <a className="text-link" href="https://codeforces.com/profile/mustafa_saad132" target="_blank" rel="noopener">Codeforces <Icon /></a>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      <div className="projects content">
        {projects.map(({ name, description, result, stack, links }) => (
          <article key={name}>
            <div className="route" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <path vectorEffect="non-scaling-stroke" d="M50 0 C25 17 0 30 0 50 S25 83 50 100" />
              </svg>
              <span />
            </div>
            <div className="description">
              <h3>{name}</h3>
              <p>{description}</p>
              <p className="metric">{result}</p>
              <ul aria-label="Technology stack">{stack.map(item => <li key={item}>{item}</li>)}</ul>
              <div className="links">
                {links.map(([label, url]) =>
                  <a key={url} href={url} target={url.startsWith('https') ? '_blank' : undefined} rel="noopener"
                    aria-label={label === 'GitHub' ? name + ' on GitHub' : undefined}>{label} <Icon /></a>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <div className="stage">
        <div className="skill-wipe">
          <h2 id="skills-title">Skills</h2>
          <svg className="coil" viewBox="-160 -160 320 320" aria-hidden="true">
            {Array.from({length: 24}, (_, i) =>
              <ellipse key={i} rx="70" ry="146" transform={`rotate(${i * 7.5}) translate(${i * .6} 0)`} />)}
          </svg>
          <div className="track">
            {skills.map(([name, items], index) =>
              <div className="category" key={name}>
                <h3>{name}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
                <span aria-hidden="true">0{index + 1} / 0{skills.length}</span>
              </div>)}
          </div>
          <div className="progress" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

function History() {
  return (
    <div id="experience" className="content history">
      <section aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <div><span>Nov 2026 – Present</span><h3>Eleven Academy</h3><p>Co-founder &amp; Lead Backend Software Engineer</p></div>
        <div><span>Jan – Apr 2026</span><h3>Space Tech</h3><p>.NET Backend Developer Intern. Built and maintained 15+ APIs and cut average query latency by 30%.</p></div>
      </section>
      <section aria-labelledby="volunteer-title">
        <h2 id="volunteer-title">Volunteering</h2>
        <div><span>Oct 2024 – Present</span><h3>ICPC Damanhour</h3><p>Community Leader &amp; Technical Committee Member. Designed a C++ and algorithms curriculum for 600+ students.</p></div>
        <div><span>Dec 2023 – Present</span><h3>GDG Damanhour</h3><p>PR, IT &amp; Event Organizer. Coordinated speakers and technical support for events serving 500+ attendees.</p></div>
      </section>
    </div>
  )
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Symbols />
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <History />
        <Contact />
      </main>
      <footer><small>© 2026 Mustafa Saad</small><a href="#home">Back to top <Icon name="down" /></a></footer>
      <ScrollEffects />
    </>
  )
}
