import '../../styles/mainboxweather.css'

function MainBoxWeather({theweather})
{
  console.log(theweather);
  return(
    <>
      <div className="main-box box weather-style">
        <span className="city-name">{`${theweather.name}, ${theweather.sys.country}`}</span>
        <img src={`https://openweathermap.org/img/wn/${theweather.weather[0].icon}@2x.png`} alt="weather logo" />
        <span className="temperature">{`${parseInt(theweather.main.temp)}°C`}</span>
        <span className="description-weather">{theweather.weather[0].main}</span>
        <span className="range-temperature">{`${parseInt(theweather.main.temp_min)}°C - ${parseInt(theweather.main.temp_max)}°C`}</span>
      </div>
    </>
  );
}

export default MainBoxWeather;