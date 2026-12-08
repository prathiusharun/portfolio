import Card from './Card'

export default function Experience() {
  return (
    <div className="space-y-8">
      <Card>
        <h3 className="exp-title">Intellive Digital</h3>
        <p className="exp-meta">2024 · Database Developer</p>
        <p className="exp-body">
          Designed and optimized PostgreSQL schemas and query performance for
          client-facing applications, reducing data retrieval bottlenecks and
          improving backend response times.
        </p>
      </Card>

      <Card>
        <h3 className="exp-title">Brototype</h3>
        <p className="exp-meta">2023 · Business Development</p>
        <p className="exp-body">
          Drove business development for a developer-training platform - managing
          client communications, running sales discussions, and building
          relationships with prospective learners and partners.
        </p>
      </Card>
    </div>
  )
}
