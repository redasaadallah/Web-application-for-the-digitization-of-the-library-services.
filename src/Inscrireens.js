import './Inscrireens.css'
import logo from './logo2.png'
import back from './back.png'
import backcover from './cover3.jpg'
import {useNavigate} from "react-router-dom"
import axios from "axios"
import React,{useState} from "react"
import cuccess from "./cuccess.png"
import mark from "./mark.png"
function Inscrireens(){
    const [dialog,setdialog]=useState(false)
    const [dialog1,setdialog1]=useState(0)
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const navigate=useNavigate();
    const onStart=()=>{
                navigate("/inscriretu");
    
    }
    const onConnect=()=>{
                navigate("/connect");
    }
    const [formData,setFormData]=useState({
        cne: '',
        nom: '',
        prenom: '',
        departement: 'Génie électrique',
        telephone: '',
        email: '',
        motpasse: '',
        genre:'ens'
    });
    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };
    const handleSubmit=async(e)=>{
        e.preventDefault();
        // *****************************************************************************
    
    const response = await axios.get(`http://localhost:8080/api/emails/check/${formData.email}`);
    console.log("hello",response.data)
//****************************************************************************** */
    if(response.data===1){
    try{
        await axios.post('http://localhost:8080/api/professeurs', formData);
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
    <img className='backcover' src={backcover}/>
        <div className="Topbar">
            <img className='logo' width="200vw" src={logo}/>
            <h1 className='bartitle'>Accédez à votre bibliothèque en ligne</h1>
       
        </div>
        {/* ============================= */}
        <div className='inscrireens'>
        <div className='inscrircover'>
        <img className='backens' width="60%" src={back}></img>
        <form className='inscrirens' onSubmit={handleSubmit}>
        <h1 className='formtitle'>Veuillez remplir ce formulaire pour créer votre compte.</h1>
        <div className='etuens'>
        <button type='button' onClick={onStart} className='button-59 ens'>Étudiant</button> 
        <button className='button-59 etu'>Enseignant</button>
        </div>
        
        <div className="wave-group">
        <input required name="nom" onChange={handleChange} type="text" className="input" />
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>N</span>
            <span className="label-char" style={{ "--index": 1 }}>o</span>
            <span className="label-char" style={{ "--index": 2 }}>m</span>
        </label>
        </div>
        <div className="wave-group">
        <input required name="prenom" onChange={handleChange} type="text" className="input" />
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>Pr</span>
            <span className="label-char" style={{ "--index": 1 }}>én</span>
            <span className="label-char" style={{ "--index": 2 }}>om</span>
            
        </label>
        </div>
        <div className='etuens'>
        <label className='option' name="departement" onChange={handleChange}>Département :</label>
        <select className='filiere'>
            <option>Génie Mathématiques</option>
            <option>Génie Informatique</option>
            <option>Génie électrique</option>
        </select>
        </div>
        <div className="wave-group">
        <input required name="telephone" onChange={handleChange} type="telephone" className="input" />
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>té</span>
            <span className="label-char" style={{ "--index": 1 }}>lé</span>
            <span className="label-char" style={{ "--index": 2 }}>ph</span>
            <span className="label-char" style={{ "--index": 3 }}>one</span>
            
        </label>
        </div>
        <div className="wave-group">
        <input required name="email" onChange={handleChange} type="email" className="input" />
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
        <input required name="motpasse" onChange={handleChange} type="password" className="input" />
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
       <div className='design'></div>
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
export default Inscrireens;