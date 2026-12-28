import speedConverter from '../../fonctions_reutilisables/speed.js'
import formatTime from '../../fonctions_reutilisables/formatTime.js'

import '../../styles/secondaryboxweather.css'

function SecondaryBoxWeather({theweather})
{
  return(
    <>
      <div className="secondary-box box weather-style">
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

export default SecondaryBoxWeather;