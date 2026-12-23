import '../styles/boutonstandard.css'

function BoutonStandard({texte,type,onClick})
{
    return(
        <>
            <button type={type} className="btn-standard box" onClick={onClick}>
                {texte}
            </button>
        </>
    );
}

export default BoutonStandard;