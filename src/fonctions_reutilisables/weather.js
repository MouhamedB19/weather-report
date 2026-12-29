import errorThrower from "./errorHandler";

const APIKEY = import.meta.env.VITE_OPEN_WEATHER_API_KEY;

async function fetchWeather(endpoint, lat, lon, signal) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/${endpoint}?lat=${lat}&lon=${lon}&appid=${APIKEY}&units=metric`,
        { signal }
    );

    errorThrower(response);

    return await response.json();
}
export default fetchWeather;