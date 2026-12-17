import weatherReportOf from '../fonctions_reutilisables/weather.js'
import{useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'


import TotalWeather from './weather-components/TotalWeather.jsx'

import Loader from './Loader.jsx'

import NoData from './NoData.jsx'


function CurrentWeather()
{
  const param = useParams();
  const cityname = param.city;
  const [report,setReport] = useState(null);
  const [loading,setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(()=>{
    const controller = new AbortController();
    let timeoutId;
    async function fetchTheWeather()
    {
      
      setError(null);
      setLoading(true);
      const start = Date.now();
      try{
        const weatherData = await weatherReportOf(cityname, controller.signal);
        setReport(weatherData);
        
      }
      catch(err){
        if(err.name === "AbortError")
          return;
        setError(err.message);
        setReport(null);
      }
    
      const elapsed = Date.now() - start;
      const minDuration = 500; // ms

      timeoutId = setTimeout(
        () => setLoading(false),
        Math.max(minDuration - elapsed, 0)
      );
        
      
    }
    fetchTheWeather();
    return ()=>{
      controller.abort();
      clearTimeout(timeoutId);
    }
  },[cityname])

  return(
    <div className="weather-container">
      {loading ? <Loader/> 
      : error || report == null  
      ? <NoData message={error ?? undefined}/>
      :<TotalWeather theweather={report}/>}
      
      
    </div>
  );
  
  
}

export default CurrentWeather;