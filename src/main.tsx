import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {HooksApp} from './HooksApp.tsx'
import { TrafficLight } from './01-useState/TrafficLight.tsx'
import { PokemonPage } from './03-examples/PokemonPage.tsx'
import { TasksApp } from './04-useReducer/TaskApp.tsx'
import { ScrambleWords } from './04-useReducer/ScrambleWords.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ScrambleWords />
  </StrictMode>,
)
