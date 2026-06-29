import { AssociationForm } from './AssociationForm'
import { Header, Screen } from './ui'

/**
 * Mittelglied: sieht NUR das letzte Wort der Vorperson und schreibt eine
 * neue Assoziation. Weder geheimer Begriff noch die übrige Kette sind sichtbar.
 */
export function ChainScreen({
  name,
  lastWord,
  onSubmit,
}: {
  name: string
  lastWord: string
  onSubmit: (text: string) => void
}) {
  return (
    <Screen>
      <Header />
      <p className="text-center text-slate-400">
        <span className="font-semibold text-slate-200">{name}</span>, schreib eine neue Assoziation
        zum letzten Wort.
      </p>

      <AssociationForm
        onSubmit={onSubmit}
        prompt={
          <div className="animate-fade-in text-center">
            <p className="text-sm uppercase tracking-wide text-indigo-300">Letztes Wort</p>
            <p className="mt-2 break-words text-5xl font-extrabold leading-tight text-white">
              {lastWord}
            </p>
            <p className="mt-4 text-sm text-slate-500">
              Was fällt dir spontan dazu ein? Genau ein neues Wort.
            </p>
          </div>
        }
      />
    </Screen>
  )
}
