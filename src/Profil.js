import "./Profil.css"
import logo from './logo2.png'
import cover from "./cover3.jpg"
import logout from "./logout.png"
import wellcome from "./welcome-back.png"
import search from "./search.png"
import phone from "./phone.png"
import email from "./arroba.png"
import time from "./availability.png"
import location from "./location.png"
import logo1 from "./logo1.png"
import livre from "./livre.jpg"
import imgcover1 from "./imgcover/imgcover1.png"
import React, { useState,useRef, useEffect } from "react";
import {useNavigate} from "react-router-dom"
import axios from "axios"
import imglivre from "./data"
import folder from "./folder.png"
import backinfo from "./logo1.png"
import cuccess from "./cuccess.png"
function Profil(){
    const [dialog,setdialog]=useState(false)
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const navigate=useNavigate();
    const [modifier,setmodifier]=useState("")
    const [show,setshow]=useState(false)
const [user, setUser] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
});
    const [currentTime, setCurrentTime] = useState(new Date());
    useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000); // update every second

    return () => clearInterval(timer); // cleanup on unmount
  }, []);

  // Format time: HH:MM:SS
  const timeString = currentTime.toLocaleTimeString("fr-FR", {
    hour12: false,
  });

  // Format date: DD/MM/YYYY
  const dateString = currentTime.toLocaleDateString("fr-FR");
  useEffect(() => {
    // Get user from localStorage
    const storedUser = localStorage.getItem("user");
   
    if (storedUser) {
      setUser(JSON.parse(storedUser));
     
    } else {
      navigate("connect"); // redirect to login if not found
    }
  }, [navigate]);
// ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("user"); // remove user info
    navigate("/connect"); // redirect to login page
  };   
//   recevoir tous les livre de la base de donnee=================
  const [livres, setLivres] = useState([]);

useEffect(() => {
    axios.get("http://localhost:8080/api/livres")
      .then(response => {
        setLivres(response.data);
      })
      .catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
    }, []);
// ===============================================================
const [showdiv,setshowdiv]=useState(false);
const [selectedlivre,setselectedlivre]=useState(null);
const handleClick=(livre)=>{
    setselectedlivre(livre);
    setshowdiv(true);
    
    
}
// Scroll to the div when it appears
  const divRef = useRef(null);

  useEffect(() => {
    if (show && divRef.current) {
      divRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      
    }
  }, [show]);
//   chercher les livres disponibles====================
const [chercherlivre,setchercherlivre]=useState("");// ce que l'utilisateur écrit
const [resultat, setresultat] = useState([]); // résultat de la recherche
const [chercher, setchercher] = useState(false); // pour savoir si on a cliqué sur "Chercher"
const [selectedOption, setSelectedOption] = useState("option1"); // stores the active radio

//filtrer les cartes selon la recherche===================

const handlechercher=()=>{
if(selectedOption==="option1"){
const results=livres.filter((livre)=>
livre.titre.toLowerCase()===chercherlivre.toLowerCase()
);setresultat(results);}
else{
    const results=livres.filter((livre)=>
livre.auteur.toLowerCase()===chercherlivre.toLowerCase()
);setresultat(results);}

setchercher(true);};
const showall=()=>{
    setchercher(false)
}
// Si c'est le premier affichage (avant de cliquer)
  const cardsToShow = chercher ? resultat : livres;
//   inserer une comprunt realise=========================================================


  // Quand on clique sur "Emprunter"
  const handleSubmit = async (e) => {
    e.preventDefault();
  // 🕓 Générer la date d’emprunt automatiquement
    const today = new Date().toISOString().split('T')[0]; // format YYYY-MM-DD

    const dataToSend = {
      ...formData,
      dateEmprunt: today, // ajout automatique
      cne:user.cne,
      idLivre:selectedlivre.id
    };
    try {
      await axios.post('http://localhost:8080/api/emprunts/add', dataToSend);
      alert('📚 Emprunt ajouté avec succès !');
      setshowdiv(false);setselectedlivre(null);
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
    }
  };
  //=========================================confirmer la modification==================================================
  const [formData, setFormData] = useState({
    
  });
  // Quand on tape dans un input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const confirmer=async()=>{
    const { [modifier]: _, ...choisi}=user
    const dataToSend = {
      ...formData,
      ...choisi,
      

    };
    try {
      if(user.genre==="etu"){
        console.log(dataToSend)
      await axios.put(`http://localhost:8080/api/etudiants/${user.cne}`, dataToSend);
        setdialog(true);
        await sleep(2000); // attend 2 seconde
        setdialog(false);
    }

      else{await axios.put(`http://localhost:8080/api/professeurs/${user.email}`, dataToSend);
    setdialog(true);
        await sleep(2000); // attend 2 seconde
      setdialog(false);
    }
        setshow(false);setFormData({})
        
    } 
    catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
    }
    
    
  }    
  return(<>
    <div className="barhome">
        <div className="homebarcover"></div>
        <img className='logo' width="200vw" src={logo}/>
        <ul id="menu">
        <li class="link"><a  class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/home");
        }}> Home</a></li> 
        <li class="link"><a style={{color:"#2f7fda",borderBottom:"3px solid"}} class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/profil");
        }}>Profil</a></li>
        <li class="link"><a class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/modules");
        }}>Modules</a></li>
        <li class="link"><a class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/emprunts");
        }}>Emprunts</a></li>
        <li class="link"><a class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/forum");
        }}>Forum</a></li>
     </ul>
     <button className="deconnect" onClick={handleLogout}><img width="20" src={logout}/>Se déconnecter</button>
    </div>
    <div className="homecover">
        <img className="imgcover" src={cover}/>
        <h1 className="date">{timeString}<br/>{dateString}</h1>
        <h1 className="titlewell">Bienvenue, {user.nom} {user.prenom}<br/> dans<span> MyLibrary</span></h1>
        <img className="iconwell" src={wellcome}/>
    </div>
    
    {/* ========================================la place de la confirmation============================ */}
{/* infopers */}
    <div className="Emprunt" style={{marginBottom:show?"0%":"4%"}}>
        <img className="backinfo" src={backinfo}/>
        <div className="imginfo">
            <img className="imgfolder" src={folder}/>
        </div>
        <div className="editinfo">
            <h1 className="titreinfo">Mes informations</h1>
            <div className="divmodifier">
                <label className="labelinfo">Nom : {user.nom}</label>
                <button onClick={()=>{setmodifier("nom");setshow(true)}} className="btninfo">Modifier</button>
            </div>
            <div className="divmodifier">
                <label className="labelinfo">Prénom : {user.prenom}</label>
                <button onClick={()=>{setmodifier("prenom");setshow(true)}} className="btninfo">Modifier</button>
            </div>
            {user.genre==="etu" &&<>
            <div className="divmodifier">
                <label className="labelinfo">CNE : {user.cne}</label>
            </div>
            <div className="divmodifier">
                <label className="labelinfo">Filière : {user.filiere}</label>
                <button onClick={()=>{setmodifier("filiere");setshow(true)}} className="btninfo">Modifier</button>
            </div>
            <div className="divmodifier">
                <label className="labelinfo">Niveau d’études : {user.niveau}</label>
                <button onClick={()=>{setmodifier("niveau");setshow(true)}} className="btninfo">Modifier</button>
            </div></>}
            {user.genre==="ens" &&
            <div className="divmodifier">
                <label className="labelinfo">departement : {user.departement}</label>
                <button onClick={()=>{setmodifier("departement");setshow(true)}} className="btninfo">Modifier</button>
            </div>}
            <div className="divmodifier">
                <label className="labelinfo">Téléphone : {user.telephone}</label>
                <button onClick={()=>{setmodifier("telephone");setshow(true)}} className="btninfo">Modifier</button>
            </div>
            <div className="divmodifier">
                <label className="labelinfo">Email : {user.email}</label>
            </div>
            <div className="divmodifier">
                <label className="labelinfo">Mot de passe : ****</label>
                <button onClick={()=>{setmodifier("motpasse");setshow(true)}} className="btninfo">Modifier</button>
            </div>
        </div>
    </div>
    {show &&
    <div ref={divRef} className="casemodifier">
      <input   className="input" placeholder={"Entrez le noveau "+modifier} name={modifier} onChange={handleChange} type="text" />
      <button className="deconnect" onClick={confirmer}>Confirmer</button>
      <button  className="deconnect" onClick={()=>{setshow(false);setmodifier("")}}>Annuler</button>

    </div>}

   
    {/* =================================card============ */}
   
   
    {/* -------------------------------------------------------- */}
    <div className="bottom">
        <div className="bottom1">
            <div>
                <img width="20" src={phone}/><h1 className="info">Appelez-nous 24h/24 et 7j/7<br/><u>
+208-555-0112</u></h1>
            </div>
            <div>
                <img width="20" src={email}/><h1 className="info">Demander un devis<br/>
<u>example@gmail.com</u></h1>
            </div>
            <div>
                <img width="20" src={time}/><h1 className="info">Heures d’ouverture<br/>
Lundi - Vendredi : 9h00 - 18h00</h1>
            </div>
            <div>
                <img width="20" src={location}/><h1 className="info">Adresse<br/>
Faculté des Sciences et <br/>Techniques de Fès</h1>
            </div>
        </div>
        <div className="bottom2">
            <img  id="logobottom" src={logo1}/>
            <h1 className="rights">© Tous droits réservés 2025 par MyLabrary</h1>
        </div>
    </div>

{/* ******************************************************************************** */}
{dialog &&
        <>
   
    // {/* ============================================================== */}
    <div  className="black"></div>
    <div id="request" className="dialogsucces">
   
        <img src={cuccess}/>
        <h1>Vos informations ont été mises à jour avec succès !</h1>
        
    </div></>
        }
    </>

    );
}
export default Profil;