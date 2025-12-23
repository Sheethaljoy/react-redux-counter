import Counter from './components/Counter'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>React + Redux Toolkit Counter</h1>
        <p>A simple counter app demonstrating Redux Toolkit state management</p>
      </header>
      <main>
        <Counter />
      </main>
    </div>
  )
}

export default App
