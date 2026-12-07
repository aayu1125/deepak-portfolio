const stars = Array.from({ length: 90 }, (_, i) => ({
  id: i,
  left: `${(i * 37.7) % 100}%`,
  top: `${(i * 61.3) % 100}%`,
  size: 1 + (i % 3),
  delay: `${(i % 8) * 0.5}s`,
  duration: `${2.8 + (i % 6) * 0.7}s`,
}))

export default function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration }}
        />
      ))}
    </div>
  )
}
