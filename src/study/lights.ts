import type { Light } from './scheduler.ts'

/** Icon and label of each traffic-light state (colors always come with an icon). */
export const LIGHTS: Record<Light, { icon: string; label: string; hint: string }> = {
  discovering: { icon: '🔴', label: 'Descobrindo', hint: 'Palavra que você esqueceu ou teve alguma resposta errada. Revisões em minutos ou horas.' },
  learning: { icon: '🟡', label: 'Aprendendo', hint: 'Você acertou e já lembra, mas o intervalo ainda é de até 20 dias.' },
  learned: { icon: '🟢', label: 'Aprendido', hint: 'O app confia que você lembra por 21 dias ou mais.' },
}
