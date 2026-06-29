import type { TurnRole } from '../game/types'
import { Button, Header, Screen } from './ui'

const ROLE_HINT: Record<TurnRole, string> = {
  starter: 'Du startest die Kette und siehst den geheimen Begriff.',
  chain: 'Du siehst nur das letzte Wort und denkst dir eine neue Assoziation aus.',
  guess: 'Du rätst, welcher Begriff gesucht war.',
}

/**
 * Übergabe-Screen vor JEDEM Spielerwechsel. Verdeckt alle Spielinhalte und
 * deckt sie erst auf, wenn die richtige Person bestätigt hat.
 */
export function HandoffScreen({
  name,
  role,
  score,
  onReady,
}: {
  name: string
  role: TurnRole
  score: { correct: number; played: number }
  onReady: () => void
}) {
  return (
    <Screen>
      <Header score={score} />

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="mb-6 text-6xl" aria-hidden="true">
          📱➡️
        </div>
        <p className="text-lg text-slate-400">Gib das Handy weiter an</p>
        <p className="mt-2 break-words text-5xl font-extrabold leading-tight text-indigo-300">
          {name}
        </p>
        <p className="mt-6 max-w-xs text-balance text-slate-400">{ROLE_HINT[role]}</p>
      </div>

      <Button onClick={onReady}>Ich bin {name} – bereit</Button>
      <p className="mt-3 text-center text-xs text-slate-500">
        Erst tippen, wenn nur {name} auf den Bildschirm schaut.
      </p>
    </Screen>
  )
}
