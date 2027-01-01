import {useEffect} from "react";
import OneDayForecast from "../OneDayForecast.jsx";
function NextDaysForecast({nextForecast})
{

    const daysList = [];
    daysList.push(<OneDayForecast key={nextForecast[0].date} oneDay={nextForecast[0]} isToday={true}/>);
    for (let i = 1; i < nextForecast.length; i++) {
        const day = nextForecast[i];
        daysList.push(
            <OneDayForecast key={day.date} oneDay={day} isToday={false}/>
        );
    }
    return(
        <ul className="days-list">
            {daysList}
        </ul>
    );
}

export default NextDaysForecast;