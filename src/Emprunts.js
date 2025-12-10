import "./Emprunts.css"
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
import backinfo from "./logo1.png"
import livre1 from "./livres/livre1.pdf"
import livre2 from "./livres/livre2.pdf"
import livre3 from "./livres/livre3.pdf"
import livre4 from "./livres/livre4.pdf"
import livre5 from "./livres/livre5.pdf"
import livre6 from "./livres/livre6.pdf"
import livre7 from "./livres/livre7.pdf"
import livre8 from "./livres/livre8.pdf"
import livre9 from "./livres/livre9.pdf"
import livre10 from "./livres/livre10.pdf"
import livre11 from "./livres/livre11.pdf"
import livre12 from "./livres/livre12.pdf"
import livre13 from "./livres/livre13.pdf"
import livre14 from "./livres/livre14.pdf"
import livre15 from "./livres/livre15.pdf"
import livre16 from "./livres/livre16.pdf"
import livre17 from "./livres/livre17.pdf"
import livre18 from "./livres/livre18.pdf"
import livre19 from "./livres/livre19.pdf"
import livre20 from "./livres/livre20.pdf"
import { Document, Page } from 'react-pdf';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';

const livreimported=[livre1,livre2,livre3,livre4,livre5,livre6,livre7,livre8,livre9,livre10,livre11,livre12,livre13,livre14,livre15,livre16,livre17,livre18,livre19,livre20];
function Emprunts(){
    const navigate=useNavigate();
      // const [user, setUser] = useState({cne:"", nom: "", prenom: "" });
const [user, setUser] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
});
const [finished,setfiniched]=useState("")
// =================================la date et l'houre=========================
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
// ================================================================================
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
// ==========================================================================================
// useEffect(() => {
//     // Get user from localStorage
//     const storedUser = localStorage.getItem("user");
    
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
     
//     } else {
//       navigate("connect"); // redirect to login if not found
//     }
//   }, [navigate]);
//   recevoir tous les emprunt de la base de donnee==========================================
const [error, setError] = useState(""); // message d'erreur
const [listelivre, setListelivre] = useState(() => {
  // récupérer la valeur sauvegardée si elle existe
  const saved = localStorage.getItem("listelivre");
  return saved ? JSON.parse(saved) : [];
});
// const [listelivre, setListelivre] = useState([])
const [emprunt,setemprunt]=useState([]);
useEffect(() => {
  const fetchEmprunts = async () => {
    try {
      
      const res = await axios.get(`http://localhost:8080/api/emprunts/${user.genre==="etu"?"cne/"+user.cne:"email/"+user.email}`);
      const data = res.data;
      setemprunt(data);
      console.log("emprunt",emprunt);
      const livresPromises = data.map(e => axios.get(`http://localhost:8080/api/livres/${e.idLivre}`));
const livresResponses = await Promise.all(livresPromises);
const livresData = livresResponses.map(res => res.data);
console.log("livredata",livresData)
// Mettre à jour le state ET le localStorage
        localStorage.setItem("listelivre", JSON.stringify(livresData));
        setListelivre(JSON.parse(localStorage.getItem("listelivre")))
        console.log("listelivre",listelivre)
        
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la connexion au serveur.");
    }
  };

  fetchEmprunts(); // 👉 on appelle la fonction async
}, []); // se déclenche à chaque changement de navigate
// l'emprunt clique sur le button ==================================
const [showdiv,setshowdiv]=useState(false);
const [selectedemprunt,setselectedemprunt]=useState({
  cne: "R130074152",
  dateEmprunt: "2025-10-08",
  dateFin: "2025-10-18",
  id: 26,
  idLivre: 3,
  type: "Papier"
});
const handleClick=(emp)=>{
    setselectedemprunt(emp);
    
    // alert(listelivre[listelivre.findIndex(livre=>livre.id===selectedemprunt.idLivre)].fichier)
        // alert(listelivre[listelivre.findIndex(livre=>livre.id===emp.idLivre)].fichier)

    // window.open(listelivre[listelivre.findIndex(livre=>livre.id===emp.idLivre)].fichier, "_blank")
    // window.open(livre4, "_blank")
    setshowdiv(true);
}
// ===============================================================
// Scroll to the div when it appears
  const divRef = useRef(null);

  useEffect(() => {
    if (showdiv && divRef.current) {
      divRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      
    }
  }, [showdiv]);

// Forcer React-PDF à utiliser le même worker
// pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

useEffect(() => {
     
      // alert(livre4)
      // alert(listelivre[3].fichier)
      // alert(listelivre[3].imgcover)
}, [selectedemprunt]);



  return(<>
    <div className="barhome">
        <div className="homebarcover"></div>
        <img className='logo' width="200vw" src={logo}/>
        <ul id="menu">
        <li class="link"><a  class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/home");
        }}> Home</a></li> 
        <li class="link"><a  class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/profil");
        }}>Profil</a></li>
        <li class="link"><a  class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/modules");
        }}>Modules</a></li>
        <li class="link"><a style={{color:"#2f7fda",borderBottom:"3px solid"}} class="inlink" href="#" onClick={(e) => {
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
    {showdiv && selectedemprunt && (<>
    <div id="black"  className="black"></div>

    <div id="pdfopened" style={{ height: '700px',width:'50%', }} >
       {/* </div>ref={divRef}  className="Emprunt" > */}
       
        <div  className="myDiv" style={{ height: '650px',width:'90%',borderRadius:"30px"  }}>
      <Worker workerUrl={`https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`}>
        <Viewer
          fileUrl={`${livreimported[selectedemprunt.idLivre-1]}`}
          defaultScale={1.0}
          showToolbar={false} // 🔹 pas de barre d’outils
        />
      </Worker>
    </div> 
       
        <div className="confirmerbuttons">
        <button style={{ width:'80%',  }} id="fermeropenedpdf" className="btnempruntannuler" onClick={()=>{setshowdiv(false);}}>Fermer le livre</button>

      </div>
        
        
    </div></>
      )}
        {/* ====================================empruntexiste ============================================*/}
    <div className="emprunts">
      {emprunt.length>0?(
      emprunt.map((emp)=>(
       (new Date(emp.dateFin) > new Date() || (emp.type==="Papier" && new Date(emp.dateFin) < new Date())) &&(
    <div style={{backgroundColor:emp.type==="PDF" ? "#16C1E8" : new Date()<new Date(emp.dateFin) ? "#13F26F":"#FFB109"}} key={emp.id} className="empruntexist">
    <img className="empruntexistback" src={backinfo}/>
    <div className="empruntexist1">
        <img className="empruntexistimg" src={imglivre[emp.idLivre-1].imgcover}/>
        <p className="empruntexistgenre">{emp.type}</p>
    </div>
    <div className="empruntexist2">
        <h1 className="empruntexisttitre">{listelivre[listelivre.findIndex(livre=>livre.id===emp.idLivre)].titre}</h1>
        <p className="empruntexistdebut">Date d’emprunt : {emp.dateEmprunt}</p>
        <p className="empruntexistfin">Date de retour : {emp.dateFin}</p>
        <h1 className="empruntexiststatut">{emp.type==="PDF" ? "" : new Date()<new Date(emp.dateFin) ? "EN COURS":"Retard"}</h1>
        <button style={{visibility:emp.type==="PDF"?"visible":"hidden"}} className="empruntexistbtn" onClick={() => handleClick(emp)}>{emp.type==="PDF" ? "Lire en ligne":"Prolonger l’emprunt"}</button>
    </div>
    </div>)))):(
        
          <p className="aucunlivre">
            Aucun livre trouvé.
          </p>
        )
    
    }

    </div>
    {/* ======================================================================================== */}
    
   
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
    </>
    );
}
export default Emprunts;