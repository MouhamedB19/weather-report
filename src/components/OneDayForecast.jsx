import getTheDayFrom from "../fonctions_reutilisables/getTheDayFrom.js"

function OneDayForecast({oneDay,isToday})
{
    return(
        <div className="one-day-container">
            <h3>{isToday ? "Today" : getTheDayFrom(oneDay.date)}</h3>
            <img src={`https://openweathermap.org/img/wn/${oneDay.icon}@2x.png`} alt="" />
            <span className="temperature-range">{Math.round(oneDay.min)}°C - {Math.round(oneDay.max)}°C</span>
        </div>
    );
}

export default OneDayForecast;