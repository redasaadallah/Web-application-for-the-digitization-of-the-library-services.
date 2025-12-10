import "./Home.css"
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
import React, { useState,useRef, useEffect,useLocation } from "react";
import {useNavigate} from "react-router-dom"
import axios from "axios"
import imglivre from "./data"
import cuccess from "./cuccess.png"
import request from "./request.png"
function Home(){
      // const location = useLocation(); // contient l'URL actuelle

    const [dialog,setdialog]=useState(false)
    const [dialog1,setdialog1]=useState(false)
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const navigate=useNavigate();
      const [user, setUser] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
});
const [listelivre, setListelivre] = useState(() => {
  // récupérer la valeur sauvegardée si elle existe
  const saved = localStorage.getItem("listelivre");
  return saved ? JSON.parse(saved) : [];
});

// =========================la date et l'houre========================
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
  // ==================================================================
//   useEffect(async() => {
//     // Get user from localStorage
//     const storedUser = localStorage.getItem("user");
//     console.log(user)
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     } else {
//       navigate("connect"); // redirect to login if not found
//     }
// // ************************************************************************************************************
// try {
      
//       // const res = axios.get(`http://localhost:8080/api/emprunts/${user.genre==="etu"?"cne/"+user.cne:"email/"+user.email}`);
//       const res = await axios.get(`http://localhost:8080/api/emprunts/cne/${user.cne}`);
//       console.log("fifi",res)
//       const data = res.data;
//       console.log("nono",data)
//       const livresPromises = data.map(e => axios.get(`http://localhost:8080/api/livres/${e.idLivre}`));
// const livresResponses = Promise.all(livresPromises);
// const livresData = livresResponses.map(res => res.data);
// console.log("livredata",livresData)
// // *****************************************************************************************************************


// // Mettre à jour le state ET le localStorage
//         localStorage.setItem("listelivre", JSON.stringify(livresData));
//     } catch (err) {
//       console.error(err);
//       setError("Erreur lors de la connexion au serveur.");
//     }
// //*************************************************************************************************************** */
//   }, []);
useEffect(() => {
  const fetchEmprunts = async () => {
    // Get user from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("connect"); // redirect to login if not found
      return;
    }

    try {
      const res = await axios.get(`http://localhost:8080/api/emprunts/${user.genre==="etu"?"cne/"+user.cne:"email/"+user.email}`);
      const data = res.data;
      console.log("emprunts data:", data);

      const livresPromises = data.map(e =>
        axios.get(`http://localhost:8080/api/livres/${e.idLivre}`)
      );

      const livresResponses = await Promise.all(livresPromises);
      const livresData = livresResponses.map(r => r.data);
      console.log("livresData:", livresData);

      // Mettre à jour le state ET le localStorage
      localStorage.setItem("listelivre", JSON.stringify(livresData));
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la connexion au serveur.");
    }
  };

  fetchEmprunts();
}, [navigate, user.cne]);

// ✅ Logout function
  const handleLogout = async() => {
    setdialog1(true)
     
  };   
  // ===============================oui logout==========================
  const oui=()=>{
    localStorage.removeItem("user"); // remove user info
        localStorage.removeItem("listelivre"); // remove user info
    navigate("/connect"); // redirect to login page
    setdialog1(false);
  }
  //===============================non logout=========================
  const non=()=>{
    setdialog1(false)
  }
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
// ======================================Scroll to the div when it appears
  const divRef = useRef(null);

  useEffect(() => {
    if (showdiv && divRef.current) {
      divRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      
    }
  }, [showdiv,selectedlivre]);
//   ===============================chercher les livres disponibles====================
const [chercherlivre,setchercherlivre]=useState("");// ce que l'utilisateur écrit
const [resultat, setresultat] = useState([]); // résultat de la recherche
const [chercher, setchercher] = useState(false); // pour savoir si on a cliqué sur "Chercher"
const [selectedOption, setSelectedOption] = useState("option1"); // stores the active radio

//============================filtrer les cartes selon la recherche===================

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
const [formData, setFormData] = useState({
    type: 'PDF',
    dateEmprunt: "",
    
  });
// =====================================================Quand on tape dans un input
const [dateEmprunt, setDateEmprunt] = useState(""); // date choisie par l'utilisateur
  const handleChange = (e) => {
    if(e.target.name==="dateEmprunt"){
        setDateEmprunt(e.target.value)
    }
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // ==================================================Quand on clique sur "Emprunter"
  const [nbr,setnbr]=useState(0)
  const [error, setError] = useState(""); // message d'erreur
  
  const handleSubmit = async (e) => {
    e.preventDefault();
  // 🕓 Générer la date d’emprunt automatiquement (aujourd’hui)
// const today = new Date();
// const dateEmprunt = today.toISOString().split('T')[0]; // format YYYY-MM-DD

// // // ➕ Ajouter 10 jours
// // const dateFinObj = new Date(today);
// // dateFinObj.setDate(today.getDate() + 10);
// // const dateFin = dateFinObj.toISOString().split('T')[0]; // format YYYY-MM-DD
// Suppose this comes from your input
const inputDate = "2025-10-23";

// 1️⃣ Convert it to a Date object
const dateObj = new Date(dateEmprunt);

// 2️⃣ Add 10 days
dateObj.setDate(dateObj.getDate() + 10);

// 3️⃣ Convert back to YYYY-MM-DD format
const newDate = dateObj.toISOString().split('T')[0];

    const dataToSend = {
      ...formData,
      dateFin: newDate, // ajout automatique
      cne:user.genre==="etu"?user.cne:null,
      email:user.genre==="ens"?user.email:null,
      idLivre:selectedlivre.id
    };
    console.log(dataToSend)
// =================================voir si la limite des livre emprinter=====================================
const res = await axios.get(`http://localhost:8080/api/emprunts/${user.genre==="etu"?"cne/"+user.cne:"email/"+user.email}`);
      const data = res.data;
      console.log(data.length)
  if(data.length<=6){
    try {
      await axios.post('http://localhost:8080/api/emprunts/add', dataToSend);
      console.log(dataToSend)
      if(formData.type==="Papier")setnbr(1)
      setdialog(true)
      setshowdiv(false);setselectedlivre(null)
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
    }}
    else{
        setnbr(2);setdialog(true)


    }
// ************************************************************************************************************
try {
      
      const res = await axios.get(`http://localhost:8080/api/emprunts/${user.genre==="etu"?"cne/"+user.cne:"email/"+user.email}`);
      const data = res.data;
      const livresPromises = data.map(e => axios.get(`http://localhost:8080/api/livres/${e.idLivre}`));
const livresResponses = await Promise.all(livresPromises);
const livresData = livresResponses.map(res => res.data);
console.log("livredata",livresData)
// Mettre à jour le state ET le localStorage
        localStorage.setItem("listelivre", JSON.stringify(livresData));
        
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la connexion au serveur.");
    }
//*************************************************************************************************************** */
  };
    
  return(<>
    <div className="barhome">
        <div className="homebarcover"></div>
        <img className='logo' width="200vw" src={logo}/>
        <ul id="menu">
        <li class="link"><a style={{color:"#2f7fda",borderBottom:"3px solid"
        }} class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/home");
        }}> Home</a></li> 
        <li class="link"><a class="inlink" href="#" onClick={(e) => {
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
        <h1 style={{fontFamily:"Aria"}} className="date">{timeString}<br/>{dateString}</h1>
        <h1 className="titlewell">Bienvenue, {user.nom} {user.prenom}<br/> dans<span> MyLibrary</span></h1>
        <img className="iconwell" src={wellcome}/>
    </div>
    <div className="searchdiv">
        <div className="auteur">
        <label><u>Rechercher par :</u></label>
        <input  type="radio" name="groupe1" value="option1" defaultChecked  onChange={(e) => setSelectedOption(e.target.value)}/><label>Titre</label>
        <input type="radio" name="groupe1" value="option2"  onChange={(e) => setSelectedOption(e.target.value)}/><label>Auteur</label>
        </div>
        <input value={chercherlivre} onChange={(e)=>{setchercherlivre(e.target.value)}} className="inputch" type="text" placeholder="Rechercher" />
        <button  className="chercherbtn" onClick={handlechercher}><img width="20"  src={search}/>Chercher</button>
        <button style={{ visibility: !chercher ? "hidden" : "visible" }} className="showall" onClick={showall}>Afficher tout</button>


    </div>
    {/* ========================================la place de la confirmation============================ */}
{showdiv && selectedlivre && (
    <form ref={divRef}  className="Emprunt" onSubmit={handleSubmit}>
        <div className="Emprunt1">
            <img className="imgemprunt" width='150vw' src={imglivre[selectedlivre.id-1].imgcover}/>
        </div>
        <div className="Emprunt2">
            <h1 className="titreemprunt">{selectedlivre.titre}</h1>
            <p className="auteuremprunt">{selectedlivre.auteur}</p>
            <p className="publisheremprunt">{selectedlivre.organisation}</p>
            <h6 className="presentationemprunt">Présentation</h6>
            <hr className="hremprunt"/>
            <p className="textemprunt">{selectedlivre.description}</p>
            <div className="paraemprunt">
            <label className="labelemprunt">Type de document :</label>
            <select className='typeemprunt'  name="type" value={formData.type} onChange={handleChange} required>
            <option>PDF</option>
            <option>Papier</option>
            </select >
            <label className="labelemprunt">Date d’emprunt :</label>
            <input className="typeemprunt"   
            min={new Date(Date.now() + 86400000).toISOString().split("T")[0]} // Tomorrow's date
 type="date" name="dateEmprunt" value={formData.dateFin} onChange={handleChange} required/>
        </div>
        <div className="confirmerbuttons">
        <button className="btnempruntannuler" onClick={()=>{setshowdiv(false);setselectedlivre(null);}}>Annuler l’emprunt</button>
        <button className="btnemprunt" type="submit">Confirmer l’emprunt</button>

        </div>
        </div>
        
    </form>
      )}
    {/* =================================card============ */}
    <div className="cards">
        {cardsToShow.length>0 ?(
        cardsToShow.map((livre)=>(
    <div className="card" key={livre.id}>
        <img className="gard" src={imglivre[livre.id-1].imgcover} />
        <h1 className="livretitre">{livre.titre}</h1>
        <h2 className="livreauteur">{livre.auteur}</h2>
        <h2 className="livreorg">{livre.organisation}</h2>
        <div className="dispo">
        <h1 className="disponible">DISPONIBLE</h1>
        <h1 className="pdf">PDF</h1>
        <h1 className="pdf">papier</h1>
        
        </div>
        <button onClick={() => handleClick(livre)} id="btnemp" className="deconnect">Emprunter</button>
    </div>
        ))
    ): (
        chercher && (
          <p className="aucunlivre">
            Aucun livre trouvé.
          </p>
        ))
    
    }
    </div>
    
   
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
{/* ==============================================================la boite de dialog=========================================================== */}
        {dialog &&
        <>
    // {/* ============================================================== */}
    <div  className="black"></div>
    <div style={{height:"35vh"}} id="request" className="dialogsucces">
   
        <img src={cuccess}/>
        <h1 style={{textAlign:"center"}}>L’emprunt du livre a été effectué avec succès !{nbr===1 &&<><br/>Veuillez récupérer le livre à la bibliothèque de votre faculté.<br/>
Attention, vous devez le retourner dans les délais !!</>}</h1>
      <button onClick={()=>{setdialog(false)}}>D'accord</button>

    </div></>
        }
     {nbr===2 &&
        <>
    // {/* ============================================================== */}
    <div  className="black"></div>
    <div style={{height:"35vh"}} id="request" className="dialogsucces">
   
        <img src={cuccess}/>
        <h1 style={{textAlign:"center"}}>Vous avez atteint la limite des livres que vous pouvez emprunter.</h1>
      <button onClick={()=>{setdialog(false);setnbr(0)}}>D'accord</button>

    </div></>
        }
        {dialog1 && 
        <>
        //{/* dialog de request */}
   <div className="black"></div>
    <div className="dialogsucces">
   
        <img src={request}/>
        <h1>Voulez-vous vraiment vous déconnecter ?</h1>
        <div className="btnfoi2">
        <button onClick={oui}>Oui</button>
        <button onClick={non}>Annuler</button>
        </div>
    </div>
        </>
        }
  
    </>
    );
}
export default Home;