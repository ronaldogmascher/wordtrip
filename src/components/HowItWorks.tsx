import { INTRO } from '../content/intro.ts'

// The quick introduction shown on first launch and at the top of the manual.

export default function HowItWorks() {
  return (
    <ul className="intro-list">
      {INTRO.map((item) => (
        <li key={item.icon}><span aria-hidden="true">{item.icon}</span><span>{item.text}</span></li>
      ))}
    </ul>
  )
}
