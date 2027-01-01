import {Routes,Route} from 'react-router-dom' 
import {useEffect} from 'react'
import HeaderofApp from './components/HeaderofApp.jsx'
import CurrentWeather from './components/CurrentWeather.jsx'
import './App.css'
import listecities from './fonctions_reutilisables/listecities.js'
import getTheDayFrom from './fonctions_reutilisables/getTheDayFrom.js'

function App() {
  useEffect(() =>{
    async function printCities(){
      console.log(await listecities("Saint-Louis"));
      console.log(getTheDayFrom(new Date()));
    }
    printCities();
  },[]);
  
  return (
    <>
      <HeaderofApp/>
      <Routes>
        <Route path={"/weather/:lat/:lon"} element={<CurrentWeather/>}/>
      </Routes>
    </>
  )
}

export default App
