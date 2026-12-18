import getDepartement from './listedepartements.js'

const APIKEY = import.meta.env.VITE_OPEN_WEATHER_API_KEY;


async function listecities(city)
{
    const data = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=5&appid=${APIKEY}`);
    if(!data.ok)
        throw new Error(`Geocoding error ${data.status}`);
    const res = await data.json();

    // 1. vrais doublons
    const seen = new Set();
    const unique = res.filter((p)=>{
        const key = `${p.country}-${p.lat.toFixed(2)}-${p.lon.toFixed(2)}`;
        if(seen.has(key))
            return false;
        seen.add(key);
        return true;
    });

    // 2. étiquettes en double ?
    const base = (p) => [p.name, p.state, p.country].filter(Boolean).join(", ");
    const counts = {};
    unique.forEach((p)=>{
        counts[base(p)] = (counts[base(p)] || 0) + 1;
    });

    // 3. on désambiguïse seulement ceux qui en ont besoin
    return Promise.all(unique.map(async (p)=>{
        if(counts[base(p)] === 1)
            return {...p, label: base(p)};

        if(p.country === "FR")
        {
            const dep = await getDepartement(p.lat, p.lon);
            if(dep)
                return {...p, label: `${p.name}, ${p.state} (${dep}), ${p.country}`};
        }
        // hors France, ou API de l'État en panne : coordonnées
        return {...p, label: `${base(p)} (${p.lat.toFixed(2)}, ${p.lon.toFixed(2)})`};
    }));
}

export default listecities;