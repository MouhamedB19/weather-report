import {useState, useEffect} from 'react'
import { createPortal } from 'react-dom';
import {useNavigate} from 'react-router-dom'
import listecities from '../fonctions_reutilisables/listecities.js'
import BoutonStandard from './BoutonStandard.jsx'
import Input from './Input.jsx'
import '../styles/header.css'

function HeaderofApp()
{
    const [city, setCity] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [noResult, setNoResult] = useState(false);
    const navigate = useNavigate();

    useEffect(()=>{
        const query = city.trim();
        if(query.length < 2)
            return;

        let cancelled = false;
        const timer = setTimeout(async ()=>{
            try{
                const places = await listecities(query);
                if(cancelled)
                    return; 
                setSuggestions(places);
                setNoResult(places.length === 0);
            }
            catch{
                if(!cancelled)
                    setSuggestions([]); 
            }
        }, 400);

        return ()=>{
            cancelled = true;
            clearTimeout(timer);
        };
    },[city]);

    function handleChange(event)
    {
        const value = event.target.value;
        setCity(value);
        if(value.trim().length < 2)
        {
            setSuggestions([]);
            setNoResult(false);
        }
    }

    function goToCity(place)
    {
        setSuggestions([]);
        setNoResult(false);
        navigate(`/weather/${place.lat}/${place.lon}`);
    }

    function handleSubmit(event)
    {
        event.preventDefault();
        if(suggestions.length === 1)
            goToCity(suggestions[0]);
    }

    return createPortal(
        <>
            <header>
                <h2 className="title">Weather Report</h2>
                <form onSubmit={handleSubmit}>
                    <Input typeInput={"text"} textholder={"City name"} onChange={handleChange}/>{"  "}
                    <BoutonStandard texte={"Submit"} type={"submit"}/>

                    {noResult && <div className="suggestions">No city found</div>}
                    {suggestions.length > 0 && (
                        <ul className="suggestions box">
                            {suggestions.map((p)=>(
                                <li key={`${p.lat}-${p.lon}`}>
                                    <BoutonStandard texte={p.label} type={"button"} onClick={()=>goToCity(p)}/>
                                    
                                </li>
                            ))}
                        </ul>
                    )}
                </form>
            </header>
        </>
        ,document.getElementById("header-of-app")
    );
}

export default HeaderofApp;