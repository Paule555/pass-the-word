/** Eine Karte besteht aus genau 6 thematisch verwandten Begriffen. */
export interface Card {
  id: string
  kategorie: string
  begriffe: string[] // genau 6 Einträge
}

/** Maximale Länge einer Assoziation (kurze Phrasen erlaubt). */
export const MAX_ASSOCIATION_LENGTH = 30

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 8

/** Die Phasen einer Runde – steuert, welcher Screen angezeigt wird. */
export type Phase =
  | 'setup' // Spielernamen eingeben
  | 'handoff' // Übergabe-Screen vor jedem Spielerwechsel
  | 'starter' // geheimer Begriff + erste Assoziation
  | 'chain' // nur letztes Wort + neue Assoziation
  | 'guess' // letztes Wort + 6 Optionen
  | 'reveal' // komplette Kette + Auflösung (alle sehen es gemeinsam)

/** Welche Rolle der aktuell aktive Spieler in dieser Runde hat. */
export type TurnRole = 'starter' | 'chain' | 'guess'

/** Ergebnis einer abgeschlossenen Runde – für die Verlaufs-Übersicht. */
export interface RoundResult {
  /** 1-basierte Rundennummer. */
  round: number
  kategorie: string
  secretWord: string
  guessWord: string
  correct: boolean
  starterName: string
  guesserName: string
}

export interface GameState {
  phase: Phase
  players: string[]

  /** Index (in players) des Starters der aktuellen Runde; rotiert pro Runde. */
  starterIndex: number

  /** Spieler-Indizes in Reihenfolge dieser Runde (beginnt beim Starter). */
  turnOrder: number[]

  /** Position in turnOrder, die gerade an der Reihe ist. */
  currentTurn: number

  card: Card | null
  /** Welcher der 6 Begriffe ist der geheime gesuchte Begriff. */
  secretIndex: number

  /** Assoziationskette: chain[0] vom Starter, dann je ein Mittelglied. */
  chain: string[]

  /** Vom letzten Spieler gewählter Begriff-Index (oder null vor dem Raten). */
  guessIndex: number | null

  /** Bereits gespielte Karten-IDs (für „nicht wiederholen"). */
  usedCardIds: string[]

  /** Ergebnisse aller bisher abgeschlossenen Runden (für die Übersicht). */
  history: RoundResult[]

  roundsPlayed: number
  roundsCorrect: number
}

export type Action =
  | { type: 'START_GAME'; players: string[] }
  | { type: 'HANDOFF_READY' }
  | { type: 'SUBMIT_ASSOCIATION'; text: string }
  | { type: 'SUBMIT_GUESS'; index: number }
  | { type: 'NEXT_ROUND' }
  | { type: 'RESET' }
