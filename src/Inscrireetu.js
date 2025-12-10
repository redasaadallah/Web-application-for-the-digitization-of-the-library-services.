import './Inscrireetu.css'
import logo from './logo2.png'
import back from './back.png'
import cover from "./cover3.jpg"
import axios from "axios"
import React,{useState} from "react"
import {useNavigate} from "react-router-dom"
import cuccess from "./cuccess.png"
import mark from "./mark.png"
function Inscrireetu(){
const navigate=useNavigate();

const [dialog,setdialog]=useState(false)
const [dialog1,setdialog1]=useState(0)

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const onStart=()=>{
            navigate("/inscrirens");

}
const onConnect=()=>{
            navigate("/connect");

}
const [formData,setFormData]=useState({
    cne: '',
    nom: '',
    prenom: '',
    filiere: 'SICOM',
    niveau: 'Première année',
    telephone: '',
    email: '',
    motpasse: '',
    genre:'etu'
});
const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value});
};
//***************************************************************************************** */




// *******************************************************************************************
const handleSubmit=async(e)=>{
    e.preventDefault();
// *****************************************************************************
    
    const response = await axios.get(`http://localhost:8080/api/emails/check/${formData.email}`);
    console.log("hello",response.data)
//****************************************************************************** */
    if(response.data===1){
    try{
        await axios.post('http://localhost:8080/api/etudiants', formData);
        setdialog(true);setdialog1(1)
    await sleep(2000); // attend 2 seconde
  setdialog(false);
        navigate("/connect");
      
    }catch(error){
        console.error(error);
        alert("Erreur lors de l'envoi")
    }}
    else{
        setdialog(true);setdialog1(2);
            await sleep(3000); // attend 2 seconde
            setdialog(false)
    }
};



return(
    <>
            <img className='coveretu' src={cover}/>

        <div className="Topbaretu">
            <img className='logo' width="200vw" src={logo}/>
            <h1 className='bartitle'>Accédez à votre bibliothèque en ligne</h1>
       
        </div>
         {/*==========================================  */}
        <div className='inscrire'>
        <div className='inscrircover'>
        <img className='backetu' width="60%" src={back}></img>
        <form className='inscriretu' onSubmit={handleSubmit}>
        <h1 className='formtitle'>Veuillez remplir ce formulaire pour créer votre compte.</h1>
        <div className='etuens'>
        <button type='button' className='button-59 etu'>Étudiant</button> 
        <button type='button' onClick={onStart} className='button-59 ens'>Enseignant</button>
        </div>
        <div className="wave-group">
        <input required name="cne" type="text" className="input" onChange={handleChange}/>
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>C</span>
            <span className="label-char" style={{ "--index": 1 }}>N</span>
            <span className="label-char" style={{ "--index": 2 }}>E</span>
        </label>
        </div>
        <div className="wave-group">
        <input required name="nom" type="text" className="input" onChange={handleChange}/>
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>N</span>
            <span className="label-char" style={{ "--index": 1 }}>o</span>
            <span className="label-char" style={{ "--index": 2 }}>m</span>
        </label>
        </div>
        <div className="wave-group">
        <input required name="prenom" type="text" className="input" onChange={handleChange}/>
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>Pr</span>
            <span className="label-char" style={{ "--index": 1 }}>én</span>
            <span className="label-char" style={{ "--index": 2 }}>om</span>
            
        </label>
        </div>
        <div className='etuens'>
        <label className='option'>Filière :</label>
        <select className='filiereetu' name="filiere" onChange={handleChange}>
            <option>SICOM</option>
            <option>IAA</option>
            <option>SMIA</option>
            <option>GM</option>
            <option>ISACQ</option>
            <option>GCIV</option>

        </select>
        <label className='option'>Niveau d’etude :</label>
        <select className='filiereetu' name="niveau" onChange={handleChange}>
            <option>Première année</option>
            <option>Deuxième année</option>
            <option>Troisième année</option>
        </select>
        </div>
        <div className="wave-group">
        <input required type="telephone" name="telephone"  className="input" onChange={handleChange}/>
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>té</span>
            <span className="label-char" style={{ "--index": 1 }}>lé</span>
            <span className="label-char" style={{ "--index": 2 }}>ph</span>
            <span className="label-char" style={{ "--index": 3 }}>one</span>
            
        </label>
        </div>
        <div className="wave-group">
        <input required name="email" type="email" className="input" onChange={handleChange}/>
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>E</span>
            <span className="label-char" style={{ "--index": 1 }}>m</span>
            <span className="label-char" style={{ "--index": 2 }}>a</span>
            <span className="label-char" style={{ "--index": 3 }}>i</span>
            <span className="label-char" style={{ "--index": 4 }}>l</span>
        </label>
        </div>
        <div className="wave-group">
        <input required name="motpasse" type="password" className="input" onChange={handleChange}/>
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>M</span>
            <span className="label-char" style={{ "--index": 1 }}>ot d</span>
            <span className="label-char" style={{ "--index": 2 }}>e p</span>
            <span className="label-char" style={{ "--index": 3 }}>a</span>
            <span className="label-char" style={{ "--index": 4 }}>ss</span>
            <span className="label-char" style={{ "--index": 5 }}>e</span>
        </label>
        </div>
            <button className='commencer' type='submit'>S'inscrire</button>
            <div className='etuens'>
            <p >Vous avez déjà un compte ?</p>
            <button type='button' onClick={onConnect} className='button-59'>Se connecter</button>
            </div>
        </form>
       </div>
       <div className='designetu'></div>
       </div>
{/* ==============================================================la boite de dialog=========================================================== */}
        {dialog &&
        <>
   
    // {/* ============================================================== */}
    <div  className="black"></div>
    <div id="request" className="dialogsucces">
   
        <img src={dialog1===1?cuccess:mark}/>
        <h1>{dialog1===1?"Votre inscription a été effectuée avec succès !":"L’email que vous avez inséré n’est pas un email académique !"}</h1>
        
    </div></>
        }
        </>
);
}
export default Inscrireetu;