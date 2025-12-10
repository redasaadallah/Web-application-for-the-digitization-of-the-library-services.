import cuccess from "./cuccess.png"
import "./Composants.css"
import request from "./request.png"
function Composants(){
return(
    <>
   {/* dialog de request */}
   <div className="black"></div>
    <div className="dialogsucces">
   
        <img src={request}/>
        <h1>Êtes-vous sûr de vouloir modifier vos informations ?</h1>
        <div className="btnfoi2">
        <button>Oui</button>
        <button>Annuler</button>
        </div>
    </div>
    {/* ============================================================== */}
    <div  className="black"></div>
    <div id="request" className="dialogsucces">
   
        <img src={cuccess}/>
        <h1>Le document a été déposé avec succès !</h1>

    </div>
    {/* ===================================recuperation du mot de passe */}
    <div  className="black"></div>
    <div id="request" className="dialogsucces">
    <div className="wave-group">
        <input required name="cne" type="text" className="input" />
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>E</span>
            <span className="label-char" style={{ "--index": 1 }}>ma</span>
            <span className="label-char" style={{ "--index": 2 }}>il</span>
        </label>
        </div>
                <button>Envoyer</button>

    </div>
    </>
);
}
export default Composants;