import type { GameState } from '../game/types'
import { GameOverview } from './GameOverview'
import { Button, Header, Screen } from './ui'

/**
 * Auflösung – wird von allen gemeinsam angeschaut (kein Übergabe-Screen davor).
 * Zeigt die komplette Kette mit Namen, den Tipp und ob richtig geraten wurde.
 */
export function RevealScreen({
  state,
  onNextRound,
  onEnd,
}: {
  state: GameState
  onNextRound: () => void
  onEnd: () => void
}) {
  const { players, card, secretIndex, chain, guessIndex, turnOrder } = state
  if (!card || guessIndex === null) return null

  const secretWord = card.begriffe[secretIndex]
  const guessWord = card.begriffe[guessIndex]
  const correct = guessIndex === secretIndex
  const guesserName = players[turnOrder[turnOrder.length - 1]]
  const score = { correct: state.roundsCorrect, played: state.roundsPlayed }

  return (
    <Screen>
      <Header score={score} />

      <div
        className={
          'animate-fade-in rounded-2xl border p-5 text-center ' +
          (correct ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-rose-500/50 bg-rose-500/10')
        }
      >
        <p className="text-5xl" aria-hidden="true">
          {correct ? '🎉' : '🙈'}
        </p>
        <p className="mt-2 text-2xl font-extrabold">
          {correct ? 'Richtig geraten!' : 'Daneben!'}
        </p>
        <p className="mt-1 text-slate-300">
          <span className="font-semibold">{guesserName}</span> tippte auf{' '}
          <span className="font-semibold">{guessWord}</span>
          {!correct && (
            <>
              {' '}— gesucht war <span className="font-semibold text-emerald-300">{secretWord}</span>
            </>
          )}
          .
        </p>
        <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">
          Kategorie: {card.kategorie}
        </p>
      </div>

      <div className="mt-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
          Die Kette
        </h2>
        <ol className="relative flex flex-col gap-3 border-l-2 border-slate-700 pl-5">
          {/* Geheimer Begriff – nur der Starter kannte ihn. */}
          <li className="relative">
            <Dot className="bg-emerald-400" />
            <p className="text-xs uppercase tracking-wide text-emerald-300">Geheimer Begriff</p>
            <p className="text-xl font-bold text-white">{secretWord}</p>
          </li>

          {/* Jede Assoziation mit Autor. */}
          {chain.map((word, i) => (
            <li key={i} className="relative">
              <Dot className="bg-indigo-400" />
              <p className="text-xs text-slate-500">{players[turnOrder[i]]}</p>
              <p className="text-lg font-semibold text-slate-100">{word}</p>
            </li>
          ))}

          {/* Tipp der letzten Person. */}
          <li className="relative">
            <Dot className={correct ? 'bg-emerald-400' : 'bg-rose-400'} />
            <p className="text-xs text-slate-500">{guesserName} riet</p>
            <p
              className={
                'text-lg font-bold ' + (correct ? 'text-emerald-300' : 'text-rose-300')
              }
            >
              {guessWord} {correct ? '✓' : '✗'}
            </p>
          </li>
        </ol>
      </div>

      {/* Übersicht: wie das Spiel bisher gelaufen ist. */}
      <GameOverview history={state.history} />

      <div className="mt-8 flex flex-col gap-3">
        <Button onClick={onNextRound}>Nächste Runde</Button>
        <Button variant="ghost" onClick={onEnd}>
          Spiel beenden
        </Button>
      </div>
    </Screen>
  )
}

function Dot({ className }: { className: string }) {
  return (
    <span
      className={'absolute -left-[1.625rem] top-1.5 h-3 w-3 rounded-full ring-4 ring-slate-950 ' + className}
      aria-hidden="true"
    />
  )
}
