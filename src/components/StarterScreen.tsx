import { AssociationForm } from './AssociationForm'
import { Header, Screen } from './ui'

/**
 * Starter sieht den geheimen Begriff und schreibt die erste Assoziation.
 */
export function StarterScreen({
  name,
  secretWord,
  kategorie,
  onSubmit,
}: {
  name: string
  secretWord: string
  kategorie: string
  onSubmit: (text: string) => void
}) {
  return (
    <Screen>
      <Header />
      <p className="text-center text-slate-400">
        <span className="font-semibold text-slate-200">{name}</span>, merk dir den geheimen Begriff
        und schreib die erste Assoziation.
      </p>

      <AssociationForm
        secretWord={secretWord}
        onSubmit={onSubmit}
        prompt={
          <div className="animate-fade-in text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Kategorie: {kategorie}
            </p>
            <p className="mt-3 text-sm uppercase tracking-wide text-indigo-300">
              Geheimer Begriff
            </p>
            <p className="mt-2 break-words text-5xl font-extrabold leading-tight text-white">
              {secretWord}
            </p>
            <p className="mt-4 text-sm text-slate-500">
              Nur du siehst dieses Wort. Schreib etwas, das dich daran erinnert –
              aber verrate es nicht zu offensichtlich.
            </p>
          </div>
        }
      />
    </Screen>
  )
}
