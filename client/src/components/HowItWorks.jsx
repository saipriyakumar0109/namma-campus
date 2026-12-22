import './HowItWorks.css'

const steps = [
  {
    title: '01 — Report',
    text: 'Tell us about a problem in your campus and submit a complaint.',
  },
  {
    title: '02 — Track',
    text: 'Follow your complaint and stay updated on its progress.',
  },
  {
    title: '03 — Improve',
    text: 'Share ideas and help create a better campus for everyone.',
  },
]

function HowItWorks() {
  return (
    <section className="how" id="how-it-works">
      <h2>How Namma Campus Works</h2>

      <div className="cards">
        {steps.map((step) => (
          <div className="card" key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks