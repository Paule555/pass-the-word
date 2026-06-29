import { useState } from 'react'
import { Button, Header, Screen } from './ui'

/**
 * Letzte Person: sieht das letzte Wort der Kette plus alle 6 Begriffe der Karte
 * und rät, welcher davon der gesuchte geheime Begriff war.
 */
export function GuessScreen({
  name,
  lastWord,
  kategorie,
  begriffe,
  onGuess,
}: {
  name: string
  lastWord: string
  kategorie: string
  begriffe: string[]
  onGuess: (index: number) => void
}) {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <Screen>
      <Header />
      <p className="text-center text-slate-400">
        <span className="font-semibold text-slate-200">{name}</span>, welcher Begriff war gesucht?
      </p>

      <div className="mt-4 animate-fade-in text-center">
        <p className="text-sm uppercase tracking-wide text-indigo-300">Letztes Wort der Kette</p>
        <p className="mt-1 break-words text-4xl font-extrabold leading-tight text-white">
          {lastWord}
        </p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Kategorie: {kategorie}
        </p>
      </div>

      <div className="mt-6 flex-1">
        <ul className="grid grid-cols-1 gap-3">
          {begriffe.map((begriff, i) => {
            const isSelected = selected === i
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-pressed={isSelected}
                  className={
                    'min-h-14 w-full rounded-2xl border-2 px-5 py-4 text-lg font-semibold transition-colors ' +
                    (isSelected
                      ? 'border-indigo-400 bg-indigo-500/20 text-white'
                      : 'border-slate-700 bg-slate-800 text-slate-100 hover:border-slate-500')
                  }
                >
                  {begriff}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-6">
        <Button onClick={() => selected !== null && onGuess(selected)} disabled={selected === null}>
          {selected === null ? 'Begriff auswählen' : 'Tipp bestätigen'}
        </Button>
      </div>
    </Screen>
  )
}
