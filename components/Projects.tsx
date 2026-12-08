type Project = {
  title: string
  url: string
  description: string
  outcome: string
  note?: string
}

const projects: Project[] = [
  {
    title: 'Savyam AI',
    url: 'https://www.savyam.ai/',
    description:
      'Company website for an AI startup - designed and built as a fast, static site.',
    outcome: 'Lighthouse 100/100 Performance · LCP 0.9s · CLS 0',
  },
  {
    title: 'Synvictus',
    url: 'https://synvictus.com/',
    description:
      'Business website built and shipped end-to-end for a real client.',
    outcome: 'Lighthouse 100/100 Performance & Accessibility · LCP 0.9s · TBT 0ms',
  },
  {
    title: 'Rohith Varadarajan',
    url: 'https://rohithvaradarajan.com/',
    description: 'Personal site designed and built, handed over to the client.',
    outcome: 'Original design · since updated by client',
    note: 'Design has since been changed by the client after handover.',
  },
]

export default function Projects() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <a
          key={project.title}
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card"
        >
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p className="project-outcome">{project.outcome}</p>
          {project.note && <small className="project-note">{project.note}</small>}
          <span className="project-link">
            Visit site <span aria-hidden="true">→</span>
          </span>
        </a>
      ))}
    </div>
  )
}
