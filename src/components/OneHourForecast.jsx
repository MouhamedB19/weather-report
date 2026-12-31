import '../styles/onehourforecast.css'
function OneHourForecast({hour})
{
    return(
        <>
            <div className="hour-container">
                <span className="hour">{hour["time"]}</span>
                <img src={`https://openweathermap.org/img/wn/${hour["icon"]}@2x.png`} alt="" />
                <span className="temperature">{hour["temp"]}°C</span>
            </div>
        </>
    );
}

export default OneHourForecast;