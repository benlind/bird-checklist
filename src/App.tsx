import './App.css'
import Header from './components/Header'
import Checklist from './components/Checklist'
import { StrictMode } from 'react'
import { Provider } from 'react-redux'
import store from './store'

function App() {
  return (
    <StrictMode>
      <Provider store={store}>
        <Header />
        <Checklist />
      </Provider>
    </StrictMode>
  )
}

export default App
