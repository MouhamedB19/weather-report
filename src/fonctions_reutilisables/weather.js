const APIKEY = import.meta.env.VITE_OPEN_WEATHER_API_KEY;

async function weatherReportOf(thecity)
{
    console.log("The city: " + thecity);
    const data = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${thecity}&appid=${APIKEY}&units=metric`);
    const result = await data.json();
    return result;
}

export default weatherReportOf;