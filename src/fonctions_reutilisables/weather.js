const APIKEY = import.meta.env.VITE_OPEN_WEATHER_API_KEY;

async function weatherReportOf(lat,lon, signal)
{
    const data = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIKEY}&units=metric`, {signal});
    if(data.status === 404)
        throw new Error("Cannot find the city");
    if(!data.ok)
        throw new Error("Weather report server error");
    
    const result = await data.json();
    return result;
}

export default weatherReportOf;