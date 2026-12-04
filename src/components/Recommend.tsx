// "Recomendado a partir de…": the Autoescola trails no longer wait for the trip, but a level or
// topic that builds on what the trip teaches says so, so the traveler knows they are skipping ahead.

export default function Recommend({ when, why }: { when: string; why?: string }) {
  return (
    <p className="recommend">
      💡 <strong>Recomendado ao {when}.</strong> {why ?? 'Este assunto usa palavras e estruturas que a viagem ensina até lá.'} Pode treinar agora mesmo: só saiba que alguns pontos podem parecer difíceis.
    </p>
  )
}
