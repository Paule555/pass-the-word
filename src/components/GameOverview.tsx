import type { RoundResult } from '../game/types'

/**
 * Übersicht „Spielverlauf" – wird nach jeder Runde auf der Auflösung gezeigt.
 * Headline-Statistik (gespielt / richtig / Quote) plus eine kompakte Liste
 * aller bisher gespielten Runden. Die zuletzt gespielte Runde ist hervorgehoben.
 */
export function GameOverview({ history }: { history: RoundResult[] }) {
  const played = history.length
  const correct = history.filter((r) => r.correct).length
  const quote = played > 0 ? Math.round((correct / played) * 100) : 0

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
        Spielverlauf
      </h2>

      {/* Headline-Statistik */}
      <div className="mb-4 grid grid-cols-3 gap-2 rounded-2xl bg-slate-800/60 p-3 text-center">
        <Stat label="Runden" value={String(played)} />
        <Stat label="Richtig" value={String(correct)} accent />
        <Stat label="Quote" value={`${quote}%`} />
      </div>

      {/* Pro-Runde-Liste (älteste oben) */}
      <ol className="flex flex-col gap-2">
        {history.map((r, i) => {
          const isCurrent = i === history.length - 1
          return (
            <li
              key={r.round}
              className={
                'rounded-xl border px-3 py-2 ' +
                (isCurrent
                  ? 'border-indigo-400/60 bg-indigo-500/10'
                  : 'border-slate-700/70 bg-slate-800/40')
              }
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-700 text-xs font-bold text-slate-200">
                    {r.round}
                  </span>
                  <span className="truncate text-sm font-semibold text-slate-200">
                    {r.kategorie}
                  </span>
                </span>
                <span
                  className={
                    'shrink-0 text-lg font-bold ' +
                    (r.correct ? 'text-emerald-300' : 'text-rose-300')
                  }
                >
                  {r.correct ? '✓' : '✗'}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Geheim: <span className="font-medium text-slate-200">{r.secretWord}</span>
                {' · '}
                {r.guesserName} tippte:{' '}
                <span
                  className={'font-medium ' + (r.correct ? 'text-emerald-300' : 'text-rose-300')}
                >
                  {r.guessWord}
                </span>
              </p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Stat({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <p className={'text-2xl font-extrabold ' + (accent ? 'text-emerald-300' : 'text-white')}>
        {value}
      </p>
      <p className="text-[11px] uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  )
}
