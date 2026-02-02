import {Routes,Route} from 'react-router-dom' 
import HeaderofApp from './header.jsx'
import CurrentWeather from './body-weather.jsx'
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
