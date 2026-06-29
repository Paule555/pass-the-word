import { useEffect, useReducer } from 'react'
import { ChainScreen } from './components/ChainScreen'
import { GuessScreen } from './components/GuessScreen'
import { HandoffScreen } from './components/HandoffScreen'
import { RevealScreen } from './components/RevealScreen'
import { SetupScreen } from './components/SetupScreen'
import { StarterScreen } from './components/StarterScreen'
import { createInitialState, gameReducer, roleForTurn } from './game/reducer'

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState)

  // Vor versehentlichem Neuladen/Verlassen während einer laufenden Runde warnen.
  // (Ein Reload setzt das Spiel zurück, da der Zustand nur im Speicher lebt.)
  useEffect(() => {
    if (state.phase === 'setup') return
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [state.phase])

  switch (state.phase) {
    case 'setup':
      return <SetupScreen onStart={(players) => dispatch({ type: 'START_GAME', players })} />

    case 'reveal':
      return (
        <RevealScreen
          state={state}
          onNextRound={() => dispatch({ type: 'NEXT_ROUND' })}
          onEnd={() => dispatch({ type: 'RESET' })}
        />
      )
  }

  // Alle übrigen Phasen gehören zu einer aktiven Runde mit gezogener Karte.
  const card = state.card
  if (!card) return null

  const activePlayerIndex = state.turnOrder[state.currentTurn]
  const activeName = state.players[activePlayerIndex]
  const lastWord = state.chain[state.chain.length - 1] ?? ''

  switch (state.phase) {
    case 'handoff':
      return (
        <HandoffScreen
          name={activeName}
          role={roleForTurn(state.currentTurn, state.turnOrder.length)}
          score={{ correct: state.roundsCorrect, played: state.roundsPlayed }}
          onReady={() => dispatch({ type: 'HANDOFF_READY' })}
        />
      )

    case 'starter':
      return (
        <StarterScreen
          name={activeName}
          secretWord={card.begriffe[state.secretIndex]}
          kategorie={card.kategorie}
          onSubmit={(text) => dispatch({ type: 'SUBMIT_ASSOCIATION', text })}
        />
      )

    case 'chain':
      return (
        <ChainScreen
          name={activeName}
          lastWord={lastWord}
          onSubmit={(text) => dispatch({ type: 'SUBMIT_ASSOCIATION', text })}
        />
      )

    case 'guess':
      return (
        <GuessScreen
          name={activeName}
          lastWord={lastWord}
          kategorie={card.kategorie}
          begriffe={card.begriffe}
          onGuess={(index) => dispatch({ type: 'SUBMIT_GUESS', index })}
        />
      )

    default:
      return null
  }
}
