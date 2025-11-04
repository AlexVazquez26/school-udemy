import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Ejemplo } from './ejemplo'

export function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>"El Barri es gay"</div>
      <Ejemplo />
    </>
  )
}

