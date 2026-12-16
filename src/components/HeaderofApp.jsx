import {useState} from 'react'
import { createPortal } from 'react-dom';
import {useNavigate} from 'react-router-dom'

import '../styles/header.css'

function HeaderofApp()
{
    const [city, setCity] = useState("");
    const navigate = useNavigate();
    return createPortal(
        <>
            <header>
                <h2>Weather Report</h2>
                <form onSubmit={(event)=>{
                    if(city !== "")
                    {
                        event.preventDefault();
                        navigate("/city/" + city);
                    }
                }}>
                    <input type="text" className="input-city" placeholder={"City Name"} onChange={(event)=>{
                        setCity(event.target.value);    
                    }}/>{"  "}
                    <button type="submit">Submit</button>
                </form>
            </header>
        </>
        ,document.getElementById("header-of-app")
    );
}

export default HeaderofApp;