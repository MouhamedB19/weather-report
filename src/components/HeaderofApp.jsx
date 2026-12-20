import {useState} from 'react'
import { createPortal } from 'react-dom';
import {useNavigate} from 'react-router-dom'
import listecities from '../fonctions_reutilisables/listecities'

import '../styles/header.css'

function HeaderofApp()
{
    const [city, setCity] = useState("");
    const [suggestions,setSuggestions] = useState([]);
    const [noResult, setNoResult] = useState(false);
    const navigate = useNavigate();
    function goToCity(place)
    {
        setSuggestions([]);
        setNoResult(false);
        navigate(`/weather/${place.lat}/${place.lon}`);
    }

    async function handleSubmit(event)
    {
        event.preventDefault();
        if(city.trim() === "")
            return;
        try{
            const places = await listecities(city.trim());
            setNoResult(places.length === 0);
            if(places.length === 1)
                goToCity(places[0]);
            else
                setSuggestions(places);
        }
        catch{
            alert("Cannot find the city");
        }
    }
    return createPortal(
        <>
            <header>
                <h2>Weather Report</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" className="input-city" placeholder={"City Name"} onChange={(event)=>{
                        setCity(event.target.value); 
                        setSuggestions([]);
                        setNoResult(false);
                    }}/>{"  "}
                    <button type="submit">Submit</button>
                    {noResult && <div className="suggestions">No city found</div>}
                    {suggestions.length > 1 && (
                    <ul className="suggestions">
                        {suggestions.map((p)=>(
                            <li key={`${p.lat}-${p.lon}`}>
                                <button type="button" onClick={()=>goToCity(p)}>{p.label}</button>
                            </li>
                        ))}
                    </ul>)
                    }
                </form>
            </header>
        </>
        ,document.getElementById("header-of-app")
    );
}

export default HeaderofApp;