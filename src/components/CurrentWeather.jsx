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

  useEffect(()=>{
    async function fetchTheWeather()
    {
      
      setLoading(true);
      const start = Date.now();
      try{
        const weatherData = await weatherReportOf(cityname);
        setReport(weatherData);
        
      }
      catch(err){
        alert("Your forecast cannot be fetched");
        setReport(null);
      }
      finally{
        const elapsed = Date.now() - start;
        const minDuration = 500; // ms

        setTimeout(
          () => setLoading(false),
          Math.max(minDuration - elapsed, 0)
        );
        
      }
    }
    fetchTheWeather();
  },[cityname])
  
  return(
    <div className="weather-container">
      {
        loading
          ? <Loader />
          : report == null || Number(report.cod) >= 400
          ? <NoData />
          : <TotalWeather theweather={report} />
      }
    </div>
  );
  
  
}





export default CurrentWeather;