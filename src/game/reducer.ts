import { CARDS } from '../data/cards'
import type { Action, Card, GameState, RoundResult, TurnRole } from './types'

/** Zieht eine noch nicht benutzte Karte; sind alle benutzt, wird neu gemischt. */
function drawCard(usedCardIds: string[]): { card: Card; usedCardIds: string[] } {
  let available = CARDS.filter((c) => !usedCardIds.includes(c.id))
  let used = usedCardIds
  if (available.length === 0) {
    // Alle Karten durchgespielt -> Topf zurücksetzen.
    available = CARDS.slice()
    used = []
  }
  const card = available[Math.floor(Math.random() * available.length)]
  return { card, usedCardIds: [...used, card.id] }
}

/**
 * Die Rolle einer Position innerhalb der turnOrder:
 * - erste Position  -> Starter (sieht geheimen Begriff)
 * - letzte Position -> ratende Person
 * - dazwischen      -> Mittelglied (Kette)
 */
export function roleForTurn(turn: number, turnCount: number): TurnRole {
  if (turn === 0) return 'starter'
  if (turn === turnCount - 1) return 'guess'
  return 'chain'
}

/** Startet eine neue Runde mit dem gegebenen Starter und liefert die Runden-Felder. */
function beginRound(
  state: GameState,
  starterIndex: number,
): Pick<
  GameState,
  | 'phase'
  | 'starterIndex'
  | 'turnOrder'
  | 'currentTurn'
  | 'card'
  | 'secretIndex'
  | 'chain'
  | 'guessIndex'
  | 'usedCardIds'
> {
  const n = state.players.length
  // turnOrder beginnt beim Starter und läuft im Kreis durch alle Spieler.
  const turnOrder = Array.from({ length: n }, (_, i) => (starterIndex + i) % n)
  const { card, usedCardIds } = drawCard(state.usedCardIds)
  const secretIndex = Math.floor(Math.random() * card.begriffe.length)

  return {
    phase: 'handoff',
    starterIndex,
    turnOrder,
    currentTurn: 0,
    card,
    secretIndex,
    chain: [],
    guessIndex: null,
    usedCardIds,
  }
}

export function createInitialState(): GameState {
  return {
    phase: 'setup',
    players: [],
    starterIndex: 0,
    turnOrder: [],
    currentTurn: 0,
    card: null,
    secretIndex: 0,
    chain: [],
    guessIndex: null,
    usedCardIds: [],
    history: [],
    roundsPlayed: 0,
    roundsCorrect: 0,
  }
}

export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START_GAME': {
      const base: GameState = {
        ...createInitialState(),
        players: action.players,
      }
      return { ...base, ...beginRound(base, 0) }
    }

    case 'HANDOFF_READY': {
      // Übergabe bestätigt -> passenden Eingabe-Screen aufdecken.
      const role = roleForTurn(state.currentTurn, state.turnOrder.length)
      return { ...state, phase: role }
    }

    case 'SUBMIT_ASSOCIATION': {
      const text = action.text.trim()
      if (text.length === 0) return state // Leere Eingaben werden abgelehnt.
      // Starter wie Mittelglied hängen ein Wort an die Kette an,
      // danach geht es sofort zurück zum Übergabe-Screen.
      return {
        ...state,
        chain: [...state.chain, text],
        currentTurn: state.currentTurn + 1,
        phase: 'handoff',
      }
    }

    case 'SUBMIT_GUESS': {
      if (!state.card) return state
      const correct = action.index === state.secretIndex
      const result: RoundResult = {
        round: state.history.length + 1,
        kategorie: state.card.kategorie,
        secretWord: state.card.begriffe[state.secretIndex],
        guessWord: state.card.begriffe[action.index],
        correct,
        starterName: state.players[state.turnOrder[0]],
        guesserName: state.players[state.turnOrder[state.turnOrder.length - 1]],
      }
      return {
        ...state,
        guessIndex: action.index,
        phase: 'reveal',
        history: [...state.history, result],
        roundsPlayed: state.roundsPlayed + 1,
        roundsCorrect: state.roundsCorrect + (correct ? 1 : 0),
      }
    }

    case 'NEXT_ROUND': {
      const nextStarter = (state.starterIndex + 1) % state.players.length
      return { ...state, ...beginRound(state, nextStarter) }
    }

    case 'RESET':
      return createInitialState()

    default:
      return state
  }
}
