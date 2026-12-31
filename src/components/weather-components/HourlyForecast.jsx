import {useEffect} from 'react';
import OneHourForecast from "../OneHourForecast"
import toForecast from "../../fonctions_reutilisables/forecast.js"

import '../../styles/hourlyforecast.css'
function HourlyForecast({hoursforecast})
{
    useEffect(()=>{console.log(hoursforecast)},[hoursforecast]);
    const hoursList = [];
    for(let i = 0;i < hoursforecast.length;i++)
    {
        hoursList.push(
        <OneHourForecast 
        key={i} 
        hour={hoursforecast[i]}/>);
    }
    return(
        <>
            <ul className="list-hours-forecast box weather-style">
                {hoursList}
            </ul>
        </>

    );
}

export default HourlyForecast;