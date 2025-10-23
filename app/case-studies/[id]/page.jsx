import caseStudies from '../../resources/resources'
import Link from 'next/link'

export default function CaseStudyPage({ params }) {
  const { id } = params
  const study = caseStudies.find(s => s.id === id)

  if (!study) {
    return (
      <main className="min-h-screen text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl mb-4">Case Study Not Found</h1>
          <p className="text-gray-400 mb-6">We couldn't find the case study you're looking for.</p>
          <Link href="/resources" className="bg-primary px-4 py-2 rounded-md">Back to Resources</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen text-white py-24">
      <div className="container mx-auto px-6">
        <div className="mb-6">
          <div className="text-sm text-primary mb-2">{study.industry}</div>
          <h1 className="text-4xl md:text-5xl mb-4 font-['test']">{study.title}</h1>
          <div className="text-gray-400 mb-4">{study.date} • {study.authors.join(', ')}</div>
          <p className="text-gray-300 max-w-3xl mb-6">{study.summary}</p>
        </div>

        <section className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-['dena'] mb-3">Challenge</h2>
            <p className="text-gray-300 mb-6">{study.challenge}</p>

            <h2 className="text-2xl font-['dena'] mb-3">Solution</h2>
            <p className="text-gray-300 mb-6">{study.solution}</p>

            <h2 className="text-2xl font-['dena'] mb-3">Results</h2>
            <ul className="list-disc ml-5 text-gray-300 mb-6">
              {study.results.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>

            {study.pdf && (
              <a href={study.pdf} className="inline-flex items-center gap-2 bg-primary px-4 py-2 rounded-md" download>
                Download Full Case Study (PDF)
              </a>
            )}
          </div>

          <aside className="md:col-span-1">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <h3 className="text-lg font-['dena'] mb-3">Quick Facts</h3>
              <ul className="text-gray-300 text-sm space-y-2">
                <li><strong>Industry:</strong> {study.industry}</li>
                <li><strong>Date:</strong> {study.date}</li>
                <li><strong>Tags:</strong> {study.tags.join(', ')}</li>
              </ul>
            </div>

            {study.images && study.images.length > 0 && (
              <div className="mt-6 space-y-3">
                {study.images.map((src, i) => (
                  <div key={i} className="overflow-hidden rounded-lg">
                    <img src={src} alt={`${study.title} ${i+1}`} className="w-full h-40 object-cover" />
                  </div>
                ))}
              </div>
            )}
          </aside>
        </section>

        <div className="mt-12">
          <Link href="/resources" className="text-primary">Back to Resources</Link>
        </div>
      </div>
    </main>
  )
}
