import fetchWeather from '../fonctions_reutilisables/weather.js'
import toForecast from '../fonctions_reutilisables/forecast.js'
import{useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'

import getColor from '../fonctions_reutilisables/getColor.js'
import TotalWeather from './weather-components/TotalWeather.jsx'

import Loader from './Loader.jsx'

import NoData from './NoData.jsx'
import HourlyForecast from './weather-components/HourlyForecast.jsx'

import '../styles/currentweather.css'

function CurrentWeather()
{
  const {lat,lon} = useParams();
  const [report,setReport] = useState(null);
  const [forecast,setForecast] = useState(null);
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
        const weatherData = await fetchWeather("weather",lat,lon, controller.signal);
        const forecastData = await fetchWeather("forecast",lat,lon,controller.signal);
        setReport(weatherData);
        setForecast(forecastData);
      }
      catch(err){
        if(err.name === "AbortError")
          return;
        setError(err.message);
        setReport(null);
        setForecast(null);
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
  },[lat,lon]);

  useEffect(() => {
    document.body.dataset.weather = getColor(report);
    return () => { delete document.body.dataset.weather; };
  }, [report]);
  return(
    <div className="body-weather">
      <div className="weather-container">
        {loading ? <Loader/>
        : error || report == null
        ? <NoData message={error ?? undefined}/>
        :<TotalWeather theweather={report}/>}
      </div>
      <div className="forecast-container">
        {loading ? <Loader/>
        : error || forecast == null 
        ? <NoData message={error ?? undefined}/>
        :<HourlyForecast hoursforecast={toForecast(forecast,forecast.city)["hours"]}/>}
      </div>
    </div>
    
  );
  
  
}

export default CurrentWeather;