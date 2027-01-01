import HourlyForecast from "./HourlyForecast.jsx";
import NextDaysForecast from "./NextDaysForecast.jsx";

function TotalForecast({forecast})
{
    return(
        <div className="total-forecast">
            <HourlyForecast hoursforecast={forecast["hours"]}/>
            <NextDaysForecast nextForecast={forecast["days"]}/>
        </div>
    );
}

export default TotalForecast; 