async function getDepartement(lat, lon)
{
    try{
        const res = await fetch(`https://geo.api.gouv.fr/communes?lat=${lat}&lon=${lon}&fields=nom,codeDepartement`);
        if(!res.ok)
            return null;
        const data = await res.json();
        return data[0]?.codeDepartement ?? null; // "68", "57"...
    }
    catch{
        return null;
    }
}

export default getDepartement;