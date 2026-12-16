import MainBoxWeather from './MainBoxWeather.jsx'
import SecondaryBoxWeather from './SecondaryBoxWeather.jsx'

import '../../styles/totalweather.css'

function TotalWeather({theweather})
{
    return(
        <>
            
            <MainBoxWeather theweather={theweather} />
            <SecondaryBoxWeather theweather={theweather}/>
            
            
        </>
    );
}

export default TotalWeather;