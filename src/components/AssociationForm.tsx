import { useState, type ReactNode } from 'react'
import { MAX_ASSOCIATION_LENGTH } from '../game/types'
import { Button } from './ui'

/**
 * Gemeinsames Eingabeformular für Starter- und Ketten-Screen.
 * Genau ein Wort/eine kurze Phrase, Länge begrenzt, leere Eingaben abgelehnt.
 *
 * `secretWord` (optional) ermöglicht den dezenten Hinweis, falls jemand exakt
 * den geheimen Begriff eintippt – wird nicht blockiert.
 */
export function AssociationForm({
  prompt,
  secretWord,
  onSubmit,
}: {
  prompt: ReactNode
  secretWord?: string
  onSubmit: (text: string) => void
}) {
  const [value, setValue] = useState('')
  const trimmed = value.trim()
  const isEmpty = trimmed.length === 0

  const matchesSecret =
    secretWord !== undefined && trimmed.toLowerCase() === secretWord.trim().toLowerCase()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (isEmpty) return
    onSubmit(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center">{prompt}</div>

      <div className="mt-6">
        <label className="mb-2 block text-sm font-semibold uppercase tracking-wide text-slate-400">
          Deine Assoziation
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          maxLength={MAX_ASSOCIATION_LENGTH}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="ein Wort …"
          className="min-h-14 w-full rounded-2xl border border-slate-700 bg-slate-800 px-5 text-center text-2xl font-semibold text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
        />
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span>
            {matchesSecret ? (
              <span className="text-amber-400">⚠ Das ist genau der gesuchte Begriff.</span>
            ) : (
              'Genau ein Wort oder eine kurze Phrase.'
            )}
          </span>
          <span>
            {trimmed.length}/{MAX_ASSOCIATION_LENGTH}
          </span>
        </div>

        <div className="mt-4">
          <Button type="submit" disabled={isEmpty}>
            Bestätigen &amp; weitergeben
          </Button>
        </div>
      </div>
    </form>
  )
}
