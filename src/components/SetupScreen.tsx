import { useState } from 'react'
import { MAX_PLAYERS, MIN_PLAYERS } from '../game/types'
import { Button, Header, Screen } from './ui'

export function SetupScreen({ onStart }: { onStart: (players: string[]) => void }) {
  // Start mit MIN_PLAYERS leeren Feldern.
  const [names, setNames] = useState<string[]>(() => Array(MIN_PLAYERS).fill(''))

  const trimmed = names.map((n) => n.trim())
  const filled = trimmed.filter((n) => n.length > 0)

  // Doppelte Namen (case-insensitive) erkennen.
  const lower = filled.map((n) => n.toLowerCase())
  const hasDuplicates = new Set(lower).size !== lower.length

  let error: string | null = null
  if (filled.length < MIN_PLAYERS) {
    error = `Mindestens ${MIN_PLAYERS} Spieler mit Namen nötig.`
  } else if (hasDuplicates) {
    error = 'Namen müssen unterscheidbar sein (keine Doppelten).'
  }

  function updateName(index: number, value: string) {
    setNames((prev) => prev.map((n, i) => (i === index ? value : n)))
  }

  function addPlayer() {
    if (names.length < MAX_PLAYERS) setNames((prev) => [...prev, ''])
  }

  function removePlayer(index: number) {
    if (names.length > MIN_PLAYERS) {
      setNames((prev) => prev.filter((_, i) => i !== index))
    }
  }

  function handleStart() {
    if (error) return
    onStart(filled)
  }

  return (
    <Screen>
      <Header />

      <div className="mb-6">
        <h1 className="text-3xl font-extrabold leading-tight">Pass the Word</h1>
        <p className="mt-2 text-slate-400">
          Stille Post mit Wort-Assoziationen – ein Gerät, reihum weitergeben.
        </p>
      </div>

      <div className="flex-1">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-slate-400">
          Spieler (in Sitzreihenfolge)
        </h2>
        <p className="mb-4 text-xs text-slate-500">
          Das Handy wird genau in dieser Reihenfolge weitergereicht.
        </p>

        <ul className="flex flex-col gap-3">
          {names.map((name, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="w-6 shrink-0 text-center text-sm font-bold text-slate-500">
                {i + 1}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => updateName(i, e.target.value)}
                placeholder={`Name ${i + 1}`}
                maxLength={20}
                autoComplete="off"
                className="min-h-12 flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 text-lg text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
              />
              <button
                type="button"
                onClick={() => removePlayer(i)}
                disabled={names.length <= MIN_PLAYERS}
                aria-label={`Spieler ${i + 1} entfernen`}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-800 text-2xl text-slate-400 transition-colors hover:bg-slate-700 hover:text-white disabled:opacity-30"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {names.length < MAX_PLAYERS && (
          <button
            type="button"
            onClick={addPlayer}
            className="mt-3 w-full rounded-xl border border-dashed border-slate-600 py-3 text-slate-300 transition-colors hover:border-indigo-400 hover:text-white"
          >
            + Spieler hinzufügen
          </button>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {error && <p className="text-center text-sm text-amber-400">{error}</p>}
        <Button onClick={handleStart} disabled={!!error}>
          Spiel starten
        </Button>
      </div>
    </Screen>
  )
}
