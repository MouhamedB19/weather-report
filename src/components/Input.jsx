import '../styles/input.css'
function Input({typeInput,textholder,valeur,onChange,valeurMin,valeurMax})
{
    return(
        <>
            <div className="input-item">
                <input type={typeInput} placeholder={textholder} className="champ-reservation box" min={valeurMin} max={valeurMax} value={valeur} onChange={onChange} required/>
            </div>
        </>
    );
}

export default Input;