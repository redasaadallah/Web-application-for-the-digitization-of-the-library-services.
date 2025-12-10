import './Connect.css'
import logo from './logo2.png'
import back from './back.png'
import imp from './import.png'
import cover from "./cover3.jpg"
import React,{useEffect,useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"
import forgot from "./forgot.png"
import mark from "./mark.png"
import cuccess from "./cuccess.png"
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function Connect(){
    const [email,setEmail]=useState("");
    const [faled,setfaled]=useState(false)
    const [emailtosend,setemailtosend]=useState("");
    const [nbr,setnbr]=useState(0)
    const [password,setPassword]=useState("");
    const navigate=useNavigate();
    const [show,setshow]=useState(false)
    useEffect(() => {
  const user = localStorage.getItem("user");
  if (user) {
    navigate("/home"); // already logged in → go to home
  }
}, [navigate]);

    const onStart=()=>{
      navigate("/inscriretu");
    }
      const [error, setError] = useState(""); // message d'erreur
    
    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/api/etudiants/login", {
        email,
        motpasse:password
      });
      const response1 = await axios.post("http://localhost:8080/api/professeurs/login", {
        email,
        motpasse:password
      });
      console.log("departement",response1.data.departement)
      if(response.data!==0 && response1.data===0){
        // Save nom and prenom in localStorage
        localStorage.setItem(
          "user",
          JSON.stringify({
            cne:response.data.cne,
            nom: response.data.nom,
            prenom: response.data.prenom,
            genre: response.data.genre,
            filiere:response.data.filiere,
            niveau:response.data.niveau,
            telephone:response.data.telephone,
            motpasse:response.data.motpasse,
            email:response.data.email
          })
        );
        console.log(response.data.filiere)
        navigate("/home");
      }else if(response.data===0 && response1.data!==0){
        // Save nom and prenom in localStorage
        localStorage.setItem(
          "user",
          JSON.stringify({
            email: response1.data.email,
            nom: response1.data.nom,
            prenom: response1.data.prenom,
            genre: response1.data.genre,
            departement:response1.data.departement,
            motpasse:response1.data.motpasse,
            telephone:response1.data.telephone
          })
        );
  // ************************************************************************************************************
try {
      
      const res = axios.get(`http://localhost:8080/api/emprunts/${response.data!==0?"cne/"+response.data.cne:"email/"+response1.data.email}`);
      const data = res.data;
      const livresPromises = data.map(e => axios.get(`http://localhost:8080/api/livres/${e.idLivre}`));
const livresResponses = Promise.all(livresPromises);
const livresData = livresResponses.map(res => res.data);
console.log("livredata",livresData)
// Mettre à jour le state ET le localStorage
        localStorage.setItem("listelivre", JSON.stringify(livresData));
        console.log("connect",livresData)
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la connexion au serveur.");
    }
//*************************************************************************************************************** */
        navigate("/home")
      }else{
        setfaled(true)
        await sleep(3000); // attend 2 seconde
      setfaled(false);
      }
    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };
  //==================================l'envoie du email=====================================
  const showdiv=()=>{
    setshow(true)
  }
  const change=()=>{

  }
  const envoyer=async(e)=>{

    setshow(false)
    console.log(emailtosend)
    // await sleep(2000); // attend 2 seconde
    const response = await axios.post("http://localhost:8080/api/etudiants/check", {
        email:emailtosend
      });
      console.log("mememe",response)
  //======================================recupere le mot de passe si le email existe
  if(response.data!==0){
    setnbr(2);console.log(response.data)
    try {
      await axios.post("http://localhost:8080/api/mail/send", {
        to: emailtosend,
        subject: "Récupération de votre mot de passe.",
        message: "Voici votre mot de passe : "+response.data.motpasse,
      });
    } catch (err) {
      console.error(err);
      alert("Failed to send email");
    }}
  else{
    setfaled(true);setnbr(1)
    await sleep(3000); // attend 2 seconde
      setfaled(false);setnbr(0)
  }
  }
    return(
        <>
        <img className='cover' src={cover}/>
        <div className="Topbar">
            <img className='logo' width="200vw" src={logo}/>
            <h1 className='bartitle'>Accédez à votre bibliothèque en ligne</h1>
       
        </div>
        <div className='connectcover'>
        <img className='backconnect' width="90%" src={back}></img>
        <form className='connect' onSubmit={handleSubmit}>
            <img width="100vw" src={imp}/>
            <h1 className='formtitle'>Connexion à votre espace utilisateur.</h1>
            
        <div className="wave-groupconnect">
        <input required name="email"  type="text" value={email} onChange={(e)=>setEmail(e.target.value)} className="inputconnect" />
        <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>E</span>
            <span className="label-char" style={{ "--index": 1 }}>m</span>
            <span className="label-char" style={{ "--index": 2 }}>a</span>
            <span className="label-char" style={{ "--index": 3 }}>i</span>
            <span className="label-char" style={{ "--index": 4 }}>l</span>
        </label>
        </div><br/>
        <div className="wave-groupconnect">
        <input required name="cin" type="password" className="inputconnect" value={password} onChange={(e) => setPassword(e.target.value)}/>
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

            <button onClick={showdiv} type='button' className='k'>Mot de passe oublié ?</button>
            <button className='commencerconnect' type='submit'>Se connecter</button>
            <hr width="80%"/>
            <button onClick={onStart} type='button' className='button-59connect'>S'inscrire</button>
        </form>
       </div>
{/* ================================================================================== */}
{/* ===================================recuperation du mot de passe */}
{show && <>
    <div  className="black"></div>
    <form onSubmit={envoyer} id="reques" className="dialogsucces">
      <img src={forgot}></img>
    <div className="wave-group">
        <input onChange={(e)=>{setemailtosend(e.target.value);console.log(e.target.value)}}  required name="cne" type="email" className="input" />
      <span className="bar"></span>
        <label className="label">
            <span className="label-char" style={{ "--index": 0 }}>E</span>
            <span className="label-char" style={{ "--index": 1 }}>ma</span>
            <span className="label-char" style={{ "--index": 2 }}>il</span>
        </label>
        </div>
                <div className="btnfoi2">
        <button type='submit'>Envoyer</button>
        <button onClick={()=>setshow(false)} type='button'>Annuler</button>
        </div>
    </form></>}
     {faled &&
        <>
   
    // {/* ============================================================== */}
    <div  className="black"></div>
    <div id="request" className="dialogsucces">
   
        <img src={mark}/>
        <h1>{nbr===0?"Adresse e-mail ou mot de passe incorrect !":"Vous n’êtes pas encore inscrit, veuillez vous inscrire !"}</h1>
        
    </div></>
        }
{/* ================================================================ */}
{nbr===2 &&
        <>
    // {/* ============================================================== */}
    <div  className="black"></div>
    <div style={{height:"35vh"}} id="request" className="dialogsucces">
   
        <img src={cuccess}/>
        <h1 style={{textAlign:"center"}}>Le mot de passe a été envoyé dans votre boîte e-mail, veuillez le récupérer.</h1>
      <button onClick={()=>{setnbr(0)}}>D'accord</button>

    </div></>
        }
        </>
    );
}
export default Connect;