import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import PokemonFetcher from './PokemonFetch'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PokemonFetcher></PokemonFetcher>
    </>
  )
}

export default App
