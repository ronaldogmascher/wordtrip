// Themed dictation packs sold at the shop: 20 sentences of one situation of the trip, read aloud
// by the browser's voice. Sentences and translations are original content written for WordTrip.
// No digits and no quotes, so what is heard can only be written one way.

export interface DictationPack {
  /** e.g. `en:dict:airport`. Never change an id once shipped. */
  id: string
  icon: string
  name: string
  /** One line, in Portuguese, about the situations it covers. */
  about: string
  sentences: { text: string; pt: string }[]
}

/** Price of a dictation pack, in ⛽ (cheaper than a word pack: it practices words already known). */
export const DICTATION_PACK_PRICE = 2000
/** A sentence counts as mastered from this share of words right. */
export const MASTERED_ACCURACY = 0.9

const s = (text: string, pt: string) => ({ text, pt })

export const dictationPacks: DictationPack[] = [
  {
    id: 'en:dict:airport',
    icon: '✈️',
    name: 'Aeroporto e imigração',
    about: 'Check-in, embarque, avisos do alto-falante e as perguntas do oficial da imigração.',
    sentences: [
      s('Can I see your passport and boarding pass, please?', 'Posso ver seu passaporte e seu cartão de embarque, por favor?'),
      s('Would you like a window seat or an aisle seat?', 'Você prefere janela ou corredor?'),
      s('Your flight is boarding at gate twelve.', 'Seu voo está embarcando no portão doze.'),
      s('Please put your laptop in a separate tray.', 'Por favor, coloque seu notebook numa bandeja separada.'),
      s('Are you checking any bags today?', 'Você vai despachar alguma mala hoje?'),
      s('Your bag is too heavy, so there is an extra fee.', 'Sua mala está pesada demais, então há uma taxa extra.'),
      s('The flight to Miami has been delayed by one hour.', 'O voo para Miami atrasou uma hora.'),
      s('This is the final call for passengers to New York.', 'Esta é a última chamada para os passageiros para Nova York.'),
      s('What is the purpose of your visit?', 'Qual é o motivo da sua visita?'),
      s('How long are you planning to stay in the country?', 'Quanto tempo você pretende ficar no país?'),
      s('Where are you staying during your trip?', 'Onde você vai ficar durante a viagem?'),
      s('I am here on vacation with my family.', 'Estou aqui de férias com a minha família.'),
      s('Do you have anything to declare?', 'Você tem algo a declarar?'),
      s('Please fasten your seat belt and turn off your phone.', 'Por favor, aperte o cinto e desligue o celular.'),
      s('Excuse me, where can I find the baggage claim?', 'Com licença, onde fica a esteira de bagagens?'),
      s('My suitcase did not arrive with my flight.', 'Minha mala não chegou com o meu voo.'),
      s('Is there a bus from the airport to the city center?', 'Tem ônibus do aeroporto para o centro?'),
      s('I missed my connection because the first flight was late.', 'Perdi minha conexão porque o primeiro voo atrasou.'),
      s('You need to go through security again.', 'Você precisa passar pela segurança de novo.'),
      s('Welcome to the United States. Enjoy your stay.', 'Bem-vindo aos Estados Unidos. Aproveite a estadia.'),
    ],
  },
  {
    id: 'en:dict:restaurant',
    icon: '🍽️',
    name: 'No restaurante',
    about: 'Reserva, pedido, alergias, a conta e a gorjeta, do café da manhã ao jantar.',
    sentences: [
      s('I would like to book a table for two tonight.', 'Eu gostaria de reservar uma mesa para dois hoje à noite.'),
      s('Can we sit outside on the terrace?', 'Podemos sentar lá fora, no terraço?'),
      s('Are you ready to order, or do you need a few more minutes?', 'Vocês estão prontos para pedir ou precisam de mais alguns minutos?'),
      s('What would you like to drink?', 'O que vocês gostariam de beber?'),
      s('Could we have some water for the table, please?', 'Pode trazer água para a mesa, por favor?'),
      s('What do you recommend from the menu?', 'O que você recomenda do cardápio?'),
      s('I am allergic to nuts. Is there anything safe for me?', 'Sou alérgico a nozes. Tem algo seguro para mim?'),
      s('Do you have any vegetarian dishes?', 'Vocês têm pratos vegetarianos?'),
      s('How would you like your steak cooked?', 'Como você quer o ponto da carne?'),
      s('I will have the chicken with rice and a salad.', 'Vou querer o frango com arroz e uma salada.'),
      s('Excuse me, this is not what I ordered.', 'Com licença, não foi isso que eu pedi.'),
      s('Could you bring me another fork, please?', 'Pode me trazer outro garfo, por favor?'),
      s('Everything was delicious, thank you.', 'Estava tudo delicioso, obrigado.'),
      s('Would you like to see the dessert menu?', 'Vocês gostariam de ver o cardápio de sobremesas?'),
      s('Can I get the check, please?', 'Pode trazer a conta, por favor?'),
      s('Can we pay separately?', 'Podemos pagar separado?'),
      s('Is the service included in the bill?', 'O serviço está incluído na conta?'),
      s('In the United States, people usually leave a tip.', 'Nos Estados Unidos, as pessoas costumam deixar gorjeta.'),
      s('Can I have this to go?', 'Pode embalar para viagem?'),
      s('We are still waiting for our food.', 'Ainda estamos esperando a nossa comida.'),
    ],
  },
  {
    id: 'en:dict:hotel',
    icon: '🏨',
    name: 'Hotel e hospedagem',
    about: 'Check-in, problemas no quarto, café da manhã, pedidos na recepção e o check-out.',
    sentences: [
      s('I have a reservation under the name Silva.', 'Tenho uma reserva no nome Silva.'),
      s('Is breakfast included in the price?', 'O café da manhã está incluído no preço?'),
      s('What time is checkout tomorrow?', 'Que horas é o check-out amanhã?'),
      s('Could I have a room with a view of the sea?', 'Eu poderia ter um quarto com vista para o mar?'),
      s('The air conditioning in my room is not working.', 'O ar-condicionado do meu quarto não está funcionando.'),
      s('There is no hot water in the shower.', 'Não tem água quente no chuveiro.'),
      s('Could you send someone to fix the light?', 'Pode mandar alguém consertar a luz?'),
      s('What is the password for the wifi?', 'Qual é a senha do wi-fi?'),
      s('Can I leave my luggage here after checkout?', 'Posso deixar minha bagagem aqui depois do check-out?'),
      s('Could you call a taxi for me, please?', 'Pode chamar um táxi para mim, por favor?'),
      s('Is there a pharmacy near the hotel?', 'Tem uma farmácia perto do hotel?'),
      s('The room next to mine is very noisy.', 'O quarto ao lado do meu é muito barulhento.'),
      s('Could I get some extra towels, please?', 'Pode me trazer toalhas extras, por favor?'),
      s('Breakfast is served from seven to ten.', 'O café da manhã é servido das sete às dez.'),
      s('I lost the key card to my room.', 'Perdi o cartão-chave do meu quarto.'),
      s('Do you have a parking space for a motorhome?', 'Vocês têm vaga para um motorhome?'),
      s('Can I pay by card, or only in cash?', 'Posso pagar no cartão ou só em dinheiro?'),
      s('I would like to stay one more night.', 'Eu gostaria de ficar mais uma noite.'),
      s('Please wake me up early tomorrow morning.', 'Por favor, me acorde cedo amanhã de manhã.'),
      s('Thank you for everything. We had a great stay.', 'Obrigado por tudo. Tivemos uma ótima estadia.'),
    ],
  },
]

export const dictationPackSlug = (p: DictationPack) => p.id.replace(/^en:dict:/, '')

/** The id a sentence's dictations are saved under, e.g. `en:dict:airport#3`. */
export const sentenceId = (p: DictationPack, index: number) => `${p.id}#${index}`

/**
 * A round from a pack: sentences not mastered yet first (never tried, then the weakest), then the
 * mastered ones, so the pack can be practiced again and again.
 */
export function packRound(p: DictationPack, best: Map<string, number>, count: number, rng: () => number = Math.random) {
  return p.sentences
    .map((sentence, i) => ({ item: { senseId: sentenceId(p, i), text: sentence.text, pt: sentence.pt }, best: best.get(sentenceId(p, i)) ?? -1, tie: rng() }))
    .sort((a, b) => a.best - b.best || a.tie - b.tie)
    .slice(0, count)
    .map((x) => x.item)
}

/** Sentences mastered (best try at least MASTERED_ACCURACY). */
export const masteredCount = (p: DictationPack, best: Map<string, number>) =>
  p.sentences.filter((_, i) => (best.get(sentenceId(p, i)) ?? 0) >= MASTERED_ACCURACY).length
