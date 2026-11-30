import { Link } from 'react-router-dom'

/** "Rádio": learning with song lyrics the traveler pastes. Still being built; the panel button already shows. */
export default function Radio() {
  return (
    <section className="screen">
      <p className="eyebrow">📻 Rádio</p>
      <h1>Rádio do motorhome</h1>
      <div className="card">
        <p>Aqui você vai aprender inglês com as músicas que gosta: cole a letra de uma canção e o app separa as palavras para você treinar, com ditado e lacunas. A letra fica só no seu aparelho.</p>
        <p className="muted">🚧 Em construção: esta peça chega numa próxima atualização.</p>
      </div>
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}
