import { useReducer } from 'react'

const initialState = { active: 'red' }
const nextLight = { red: 'green', green: 'yellow', yellow: 'red' }

function reducer(state, action) {
  switch (action.type) {
    case 'NEXT':
      return { active: nextLight[state.active] }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <div className="app">
      <div className="card">
        <h1>Traffic Light Controller</h1>
        <div className="traffic-light">
          <div className={`light red ${state.active === 'red' ? 'active' : ''}`} />
          <div className={`light yellow ${state.active === 'yellow' ? 'active' : ''}`} />
          <div className={`light green ${state.active === 'green' ? 'active' : ''}`} />
        </div>
        <div className="status">
          Current light: <span className={state.active}>{state.active.toUpperCase()}</span>
        </div>
        <div className="controls">
          <button type="button" onClick={() => dispatch({ type: 'NEXT' })}>
            Next
          </button>
          <button type="button" className="secondary" onClick={() => dispatch({ type: 'RESET' })}>
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
