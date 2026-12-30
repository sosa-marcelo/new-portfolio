import { useState } from 'react'
type Choice = { label: string; answer: string }
export default function Example({ choices, caption }: { choices: Choice[]; caption: string }) {
  const [index, setIndex] = useState(0)
  return (
    <figure>
      <div className="example gl-panel">
        <div className="switch">
          {choices.map(({ label }, i) => (
            <button
              type="button"
              key={label}
              className="gl-btn-2"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <p id="answer" aria-live="polite">
          {choices[index].answer}
        </p>
        <noscript>
          {choices.slice(1).map((c) => (
            <p key={c.label}>{c.answer}</p>
          ))}
        </noscript>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
