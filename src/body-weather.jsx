import weatherReportOf from './weather.js'
import{useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'


function MainBoxWeather({theweather})
{
  console.log(theweather);
  return(
    <>
      <div className="main-box">
        <span className="city-name">{`${theweather.name}, ${theweather.sys.country}`}</span>
        <img src={`https://openweathermap.org/img/wn/${theweather.weather[0].icon}.png`} alt="weather logo" />
        <span className="temperature">{`${parseInt(theweather.main.temp)}°C`}</span>
        <span className="description-weather">{theweather.weather[0].main}</span>
        <span className="range-temperature">{`${parseInt(theweather.main.temp_min)}°C - ${parseInt(theweather.main.temp_max)}°C`}</span>
      </div>
    </>
  );
}

function SecondaryBoxWeather({theweather})
{
  return(
    <>
      <div className="secondary-box">
        <ul>
          <li>
            <span className="data-label">Temperature felt</span>
            <span className="data-values">{`${parseInt(theweather.main.feels_like)}°C`}</span>
          </li>
          <li>
            <span className="data-label">Speed wind</span>
            <span className="data-values">{`${speedConverter(theweather.wind.speed)} km/h`}</span>
          </li>
          <li>
            <span className="data-label">Visibility</span>
            <span className="data-values">{`${parseInt(theweather.visibility/1000)} km`}</span>
          </li>
          <li>
            <span className="data-label">Sunrise</span>
            <span className="data-values">{formatTime(theweather.sys.sunrise,theweather.timezone)}</span>
          </li>
          <li>
            <span className="data-label">Sunset</span>
            <span className="data-values">{formatTime(theweather.sys.sunset,theweather.timezone)}</span>
          </li>
        </ul>
      </div>
    </>
  );
 
}

function formatTime(unixTime, timezone = 0) {
  if (!unixTime) return "--:--";

  return new Date((unixTime + timezone) * 1000).toLocaleTimeString(
    "fr-FR",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );
}

function speedConverter(speed)
{
  return Math.round(speed * 3.6);
}

function CurrentWeather()
{
  const param = useParams();
  const cityname = param.city;
  const [report,setReport] = useState(null);
  const [loading,setLoading] = useState(false);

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
  if(report === null || report.cod >= 400)
  {
    return(
      <>
        <div className="weather-container">
          <NoData/>
        </div>
      </>
    );
  }
  else if(loading)
  {
    return(
      <>
        <div className="loader-container in-loading">
          <Loader/>
        </div>
      </>
    );
  }
  else
  {
    return(
        <>
            <div className="weather-container">
                <MainBoxWeather theweather={report}/>
                <SecondaryBoxWeather theweather={report}/>
            </div>
        </>
    );
  }
  
}

function NoData()
{
    return(
      <>
        <div className="main-box">
          <h1>No report to be fetched</h1>
        </div>
      </>  
    );
}

function Loader()
{
    return(
        <>
            <div className="main-box">
                <div className="loader"></div>
            </div>
        </>
    );
}

export default CurrentWeather;