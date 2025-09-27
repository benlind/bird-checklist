import './App.css'
import Header from './Header'
import Checklist from '../features/birdList/BirdList'
import { StrictMode } from 'react'
import { Provider } from 'react-redux'
import { store } from './store'
import Birdodex from '../features/birdodex/Birdodex'

function App() {
  return (
    <StrictMode>
      <Provider store={store}>
        <Header />
        <Birdodex />
        <Checklist />
      </Provider>
    </StrictMode>
  )
}

export default App
