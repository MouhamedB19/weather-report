import {Routes,Route} from 'react-router-dom' 
import HeaderofApp from './components/HeaderofApp.jsx'
import CurrentWeather from './components/CurrentWeather.jsx'
import './App.css'


function App() {
  return (
    <>
      <HeaderofApp/>
      <Routes>
        <Route path={"/city/:city"} element={<CurrentWeather/>}/>
      </Routes>
    </>
  )
}

export default App
