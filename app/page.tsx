import Hero from '@/components/Hero'
import Section from '@/components/Section'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <main className="site-shell">
      <Hero />

      <Section
        id="services"
        eyebrow="What I build"
        title="What I build for small businesses."
      >
        <div className="service-grid">
          <article className="service-item">
            <span className="service-number">01</span>
            <h3>Lead capture & booking</h3>
            <p>
              Landing pages, forms, booking flows and customer journeys designed
              to make it easier for people to take the next step.
            </p>
          </article>

          <article className="service-item">
            <span className="service-number">02</span>
            <h3>Internal dashboards & automation</h3>
            <p>
              Tools that replace repetitive manual work with structured
              workflows, dashboards and reliable backend systems.
            </p>
          </article>

          <article className="service-item">
            <span className="service-number">03</span>
            <h3>Performance-focused web apps</h3>
            <p>
              Fast, responsive applications with attention to caching,
              rendering, database queries and measurable performance.
            </p>
          </article>

          <article className="service-item">
            <span className="service-number">04</span>
            <h3>Full-stack applications</h3>
            <p>
              From database design and authentication to the interface your
              customers and team actually use.
            </p>
          </article>
        </div>
      </Section>

      <Section
        id="work"
        eyebrow="Selected work"
        title="Real sites, running in production."
      >
        <Projects />
      </Section>


      <Section
        id="faq"
        eyebrow="FAQ"
        title="Common questions."
      >
        <div className="faq-list">
          <details>
            <summary>How much does a static website cost?</summary>
            <p>
              Static websites start at a fixed base price depending on pages
              and features. Contact me for a quote tailored to your project.
            </p>
          </details>
          <details>
            <summary>How long does a project take?</summary>
            <p>
              A typical static website takes 1-2 weeks from kickoff to launch,
              depending on scope.
            </p>
          </details>
          <details>
            <summary>Do you work with clients remotely?</summary>
            <p>
              Yes. I work with clients across India remotely, with regular
              updates over call and email.
            </p>
          </details>
          <details>
            <summary>What is included in a static website?</summary>
            <p>
              Design, development, deployment, basic SEO setup, and a handover
              walkthrough.
            </p>
          </details>
        </div>
      </Section>



      <Section
        id="about"
        eyebrow="About"
        title="A short introduction."
      >
        <p>
          I'm Prathiush Arun, a web developer based in India. I build fast,
          conversion-focused static websites for small businesses. I've worked
          as a database developer at Intellive Digital, and before that in
          business development at Brototype. I care more about whether a site
          ships fast and converts than which framework it uses.
        </p>
      </Section>

      <Section
        id="experience"
        eyebrow="Background"
        title="Engineering experience with a business perspective."
      >
        <Experience />
      </Section>

      <Section
        id="contact"
        eyebrow="Let's talk"
        title="Need a fast, conversion-focused site?"
      >
        <Contact />
      </Section>

      <Footer />
    </main>
  )
}