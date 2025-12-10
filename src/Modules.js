import "./Modules.css"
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
import importpdf from "./importpdf.png"
import deposerimg from "./deposerimg.png"
import backinfo from "./logo1.png"
import pdf from "./pdf.png"
import { Worker, Viewer } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import cuccess from "./cuccess.png"
import request from "./request.png"
function Modules(){
    const [dialog,setdialog]=useState(false)
        const [dialog1,setdialog1]=useState(false)
        const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
        const [typecuccess,settypecuccess]=useState(0)
    const navigate=useNavigate();
    const [user, setUser] = useState(() => {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    });
// ==========================date et houre===========================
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
// ===================================================================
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
    setdialog1(true)
  };   
//   recevoir tous les livre de la base de donnee=================
  const [livres, setLivres] = useState([]);
  const [liv, setLiv] = useState([]);
  const [prof,setprof]=useState([]);
    const [acces,setacces]=useState("");
useEffect(() => {
    if(user.genre==="ens")
    axios.get(`http://localhost:8080/api/documents/email/${user.email}`)
      .then(response => {
        setLivres(response.data);setacces(response.data.acces)
        
      })
      .catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
      else{
        axios.get(`http://localhost:8080/api/documents/filiereniveau/${user.filiere}/${user.niveau}`)
      .then(response => {
        setLiv(response.data);
        console.log(response.data)
        
      })
      .catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
      // axios.get(`http://localhost:8080/api/professeurs/${liv.email}`)
      // .then(res => {
      //   setprof(res.data);
      //   console.log(res.data)
       
      // })
      // .catch(error => {
      //   console.error("Erreur lors du chargement des livres :", error);
      // });
      }
    }, []);
   // group by both nom + prenom
  const grouped = liv.reduce((acc, item) => {
    const key = `${item.nomrespo}-${item.module}`; // combine both as unique key
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
//     useEffect(() => {
//   alert("Livres updated, length:"+ livres.length);
// }, [livres]); // runs whenever 'livres' changes
// ===============================================================
const [showdiv,setshowdiv]=useState(false);
const [selected,setselected]=useState(null);
const handleClick=(item)=>{
    setselected(item);
    console.log("this is the libvre",selected)
    setshowdiv(true);
}
// Scroll to the div when it appears
  const divRef = useRef(null);

  useEffect(() => {
    if (showdiv && divRef.current) {
      divRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      
    }
  }, [showdiv]);
// //   chercher les livres disponibles====================
// const [chercherlivre,setchercherlivre]=useState("");// ce que l'utilisateur écrit
// const [resultat, setresultat] = useState([]); // résultat de la recherche
// const [chercher, setchercher] = useState(false); // pour savoir si on a cliqué sur "Chercher"
// const [selectedOption, setSelectedOption] = useState("option1"); // stores the active radio

// //filtrer les cartes selon la recherche===================

// const handlechercher=()=>{
// if(selectedOption==="option1"){
// const results=livres.filter((livre)=>
// livre.titre.toLowerCase()===chercherlivre.toLowerCase()
// );setresultat(results);}
// else{
//     const results=livres.filter((livre)=>
// livre.auteur.toLowerCase()===chercherlivre.toLowerCase()
// );setresultat(results);}

// setchercher(true);};
// const showall=()=>{
//     setchercher(false)
// }
// // Si c'est le premier affichage (avant de cliquer)
//   const cardsToShow = chercher ? resultat : livres;
//   inserer une comprunt realise=========================================================
const [formData, setFormData] = useState({
    type: 'Cours',
    niveau: '1ʳᵉ année',
    filiere:"SICOM",
    telechargeable:"oui",
    acces:"ACCESSIBLE",
    nomrespo:user.nom+" "+user.prenom
    
  });
// Quand on tape dans un input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // Quand on clique sur "Emprunter"
  const handleSubmit = async (e) => {
    e.preventDefault();

    // const dataToSend = {
    //   ...formData,
    //   email:user.email,
    //   file:fileURL,
      
    // };
    const formdata = new FormData();
    formdata.append("file", fileURL);
    formdata.append("nom", formData.nom);
    formdata.append("type", formData.type);
    formdata.append("filiere", formData.filiere);
    formdata.append("niveau", formData.niveau);
    formdata.append("telechargeable", formData.telechargeable);
    formdata.append("module", formData.module);
    formdata.append("email", user.email);
    formdata.append("acces", formData.acces);
    formdata.append("nomrespo", user.nom+" "+user.prenom);
    try {
      // await axios.post('http://localhost:8080/api/documents', dataToSend);
// await axios.post("http://localhost:8080/api/documents/upload", formdata, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });  
        const res = await axios.post(
        "http://localhost:8080/api/documents/upload",
        formdata,
        { headers: { "Content-Type": "multipart/form-data" } }
      );    
    
      setdialog(true);settypecuccess(1)
        await sleep(2000); // attend 2 seconde
      setdialog(false);
      setshowdiv(false);setFileName("");setclicked(true)
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
    }
  };
  //===========================================import file pdf ==============
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [fileURL,setfileURL]=useState(null);
  // 🔹 When button clicked, open the hidden file input
  const handleButtonClick = () => {
    fileInputRef.current.click();
    
  };

  // // 🔹 When user selects a file
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
      // const tempURL = URL.createObjectURL(file);
      setfileURL(file)
      console.log(file)
      console.log(fileURL)
    }
    // const file = fileInputRef.current.files[0];
    if (!file) return alert("Select a PDF");
    // setfileURL(file)
  };
  // ======================desactiver la cces============================

  const desacces=(emp) => {
    try {
      setacces(acces==="ACCESSIBLE"?"INACCESSIBLE":"ACCESSIBLE")
      const dataToSend = {
      ...emp,
      acces:acces, 
    };
      axios.put(`http://localhost:8080/api/documents/${emp.id}`, dataToSend);
      setselected(null);

    } catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
    }
  }
  // =======================apeller les document si on change l'accessibilite==============
  useEffect(() => {
    const modifier=async()=>{
        await axios.get(`http://localhost:8080/api/documents/email/${user.email}`)
      .then(response => {
        setLivres(response.data);
        console.log("etat",livres)
        
      })
      .catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
    }
    modifier();
    }, [acces]);
    // ========================================suppression d'un document===================
    const supprimer=async(emp) => {
    try {
      axios.delete(`http://localhost:8080/api/documents/${emp.id}`);
      setdialog(true);settypecuccess(2)
        await sleep(2000); // attend 2 seconde
      setdialog(false);
      setselected(null);setclicked(true)
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
  
    }
  }
  // =======================apeller les document si on supprime==============
  const [clicked,setclicked]=useState(false)
  useEffect(() => {
    axios.get(`http://localhost:8080/api/documents/email/${user.email}`)
      .then(response => {
        setLivres(response.data);setclicked(false)
        
      })
      .catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
    }, [clicked]);
    // ===============================oui logout==========================
  const oui=()=>{
    localStorage.removeItem("user"); // remove user info
    navigate("/connect"); // redirect to login page
    setdialog1(false);
  }
  //===============================non logout=========================
  const non=()=>{
    setdialog1(false)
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
        <li class="link"><a  class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/profil");
        }}>Profil</a></li>
        <li class="link"><a style={{color:"#2f7fda",borderBottom:"3px solid"}} class="inlink" href="#" onClick={(e) => {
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
    
      {user.genre==="ens"?(
        <>
    <button className="afficherdeposerdoc" onClick={()=>{setshowdiv(true)}}>Déposer un document</button>
    {/* deposer document */}
    <form onSubmit={handleSubmit} ref={divRef} style={{display:showdiv===false?"none":"flex"}} className="deposer">
        <img className="deposerimg" src={deposerimg}/>
        <div className="divdeposer">
            <label>Choisir un fichier PDF :</label>
            <button type="button" onClick={handleButtonClick}>téléverser un document</button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="application/pdf"
              style={{ display: "none" }}
            />
            <img className="importpdf" src={importpdf}/>
            {fileName && <p>{fileName}</p>}
        </div>
        <div>
            <label>Nom du document :   </label>
            <input name="nom" required type="text" onChange={handleChange}/>
        </div>
        <div>
            <label>Nype de document :</label>
            <select  name="type" required onChange={handleChange}>
                <option>---</option>
                <option>Cours</option>
                <option>TD</option>
                <option>TP</option>
            </select>
            <label >Filière :</label>
            <select name="filiere" required onChange={handleChange}>
                <option>---</option>

                <option>SICOM</option>
                <option>CMI</option>
                <option>IAA</option>
            </select>
        </div>
        <div>
            <label>Niveau :</label>
            <select name="niveau" required onChange={handleChange}>
              <option>---</option>
            <option>Première année</option>
            <option>Deuxième année</option>
            <option>Troisième année</option>
            </select>
            <label>Téléchargeable :</label>
            <input required type="radio" name="telechargeable" value="oui" defaultChecked onChange={handleChange}/>
            <label>Oui</label>
            <input required type="radio" name="telechargeable" value="non" onChange={handleChange}/>
            <label>Non</label>
        </div>
        
        <div>
            <label>Module :</label>
             <input name="module" required type="text" onChange={handleChange}/>
        </div>
        <div>
            <button type="reset" onClick={()=>{setshowdiv(false);setFileName("")}}>Annuler</button>
            <button type="submit">Déposer</button>
        </div>
       
    </form>
    {/* =================================les documents que l'ensienant deja deposer============ */}
    {livres.length>0 && <h1 className="titredejadeposer">Les documents déjà déposés</h1>}
    {/* dejadepose */}
    <div style={{display:"flex",flexDirection:"column",gap:"20px"}}>
      {livres.length>0?(
      livres.map((emp)=>(
    <div style={{backgroundColor:emp.acces==="ACCESSIBLE"?"#FFFFFF":"#fab2b2ff"}} key={emp.id} className="dejadepose">
        <img src={backinfo}/>
        <div>
            <p>{emp.type}</p>
            <img src={pdf}/>
        </div>
        <div>
            <h1>{emp.nom}</h1>
            <p>{"CI "+emp.filiere+" "+emp.niveau}</p>
            <div>
                <p>{emp.acces}</p>
                <button onClick={()=>desacces(emp)}>{emp.acces==="ACCESSIBLE"?"Désactiver l’accès":"Activer l’accès"}</button>
                <button onClick={()=>supprimer(emp)}>Supprimer</button>
            </div>
        </div>
    </div>))):(
      <p className="aucunlivre">
            Vous n’avez déposé aucun document.
          </p>
    )
    
  
  }
    </div>
    </>
      ):(
    <>
    {/* ========================================la place de la confirmation============================ */}
        {showdiv && selected && (
          <>
              <div id="black"  className="black"></div>

        <div id="pdfopened"  ref={divRef}  style={{ height: '700px',width:'80%', }} >
            
            <div  className="myDiv" style={{ height: '650px',width:'90%',borderRadius:"30px"  }}>
          <Worker workerUrl={`https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`}>
            <Viewer
              fileUrl={`${selected.url}`}
              defaultScale={1.0}
              showToolbar={false} // 🔹 pas de barre d’outils
            />
          </Worker>
        </div> 
            
            <div className="confirmerbuttons">
            <button style={{ width:'80%',  }} id="fermeropenedpdf" className="btnempruntannuler" onClick={()=>{setshowdiv(false);}}>Fermer le livre</button>
    
          </div>
            
            
        </div>
        </>
          )}
    {/* ===============================================coursdispo============================================================ */}
    {Object.keys(grouped).length > 0?(
    Object.entries(grouped).map(([key, items]) => {
    const [nomrespo, module] = key.split("-");
    
    return(
    <div key={key}>
    <h1 className="titrecoursdeposer">Pr. {nomrespo}  ({module})</h1>
    
    <div className="coursdispocon" style={{display:"flex",gap:"20px",overflowX:"auto",overflowY:"hidden",scrollBehavior:"smooth",whiteSpace:"nowrap"}}>
      {items.map((item) => (
    <div key={item.id}  className="coursdispo">
        <p>{item.type}</p>
        <img src={pdf}/>
        <h1>{item.nom}</h1>
        <p>{item.acces}</p>
        {item.acces==="ACCESSIBLE" && <button onClick={()=>handleClick(item)}>Ouvrir</button>}
        { item.acces==="ACCESSIBLE"&& item.telechargeable==="oui" && <button onClick={()=>window.open(item.url, "_blank")}>Télécharger</button>}
    </div>
      ))}
    </div>
  

    </div>
    )
    })):(
      <p className="aucunlivre">
            Aucun document n’a été déposé.
          </p>
    )}
    </>
    )};
    
   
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
    <div id="request" className="dialogsucces">
   
        <img src={cuccess}/>
        <h1>{typecuccess===1?"Le document a été déposé avec succès !":"Le document a été supprimé avec succès !"}</h1>
        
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
export default Modules;