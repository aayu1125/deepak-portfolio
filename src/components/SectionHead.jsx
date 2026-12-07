export default function SectionHead({ label, title, accent, sub }) {
  return (
    <div className="section-head reveal">
      <p className="label">{label}</p>
      <h2>
        {title} <span className="grad">{accent}</span>
      </h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  )
}
