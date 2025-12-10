import "./Forum.css"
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
import quest from "./ques.png"
import { hasFormSubmit } from "@testing-library/user-event/dist/utils"
import cuccess from "./cuccess.png"
import request from "./request.png"
function Forum(){
    const [typecuccess,settypecuccess]=useState(0)
    const [dialog,setdialog]=useState(false)
        const [dialog1,setdialog1]=useState(false)
        const [prof,setprof]=useState([])
        const [nomprof,setnomprof]=useState({})
        const [etu,setetu]=useState({})
        const [text,settext]=useState(null)
        const [changed, setChanged] = useState(false);
    const [selectedreponse,setselectedreponse]=useState([])

        const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const navigate=useNavigate();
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
  // *****************************appeler les proffesuer*****************
    axios.get(`http://localhost:8080/api/professeurs`)
      .then(response => {
        setprof(response.data);

    }).catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });

  // ********************************************************************
  axios.get(`http://localhost:8080/api/etudiants`)
      .then(response => {
        setetu(response.data);

    }).catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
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
//   ====================recevoir les questions=====================================
  const [question, setquestion] = useState([]);
  const [etudiant, setetudiant] = useState([]);
  const [modifier1,setmodifier1]=useState(false)

useEffect(() => {
    if(user.genre==="etu")
    axios.get(`http://localhost:8080/api/questions/cne/${user.cne}`)
      .then(response => {
        setquestion(response.data);
        console.log(response.data)
        setmodifier1(false)
      }).catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
      else axios.get(`http://localhost:8080/api/questions/email/${user.email}`)
      .then(response => {
        setquestion(response.data);
        console.log(response.data)
        setmodifier1(false)
      }).catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
    }, [modifier1]);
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
    if (showdiv && divRef.current) {
      divRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      
    }
  }, [showdiv]);
//   ======================inserer une question=========================================================
const [formData, setFormData] = useState({
    cne: user.cne,
    repondu:"non"
    
    
  });
// Quand on tape dans un input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // Quand on clique sur "Emprunter"
  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataToSend = {
      ...formData,
      
    };
    try {
      await axios.post('http://localhost:8080/api/questions', dataToSend);
      setdialog(true);settypecuccess(1)
        await sleep(2000); // attend 2 seconde
      setdialog(false);
        setmodifier1(true);
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
    }
  };
  
  //============================================afficger la case de repondre==================================================
    const [selectedId, setSelectedId] = useState(null); // ID de la question où on répond
    

  const handleRepondre = (id) => {
    // Si on reclique sur le même bouton → fermer la case
    setSelectedId(id.id);
    if(id.repondu==="oui"){
      axios.get(`http://localhost:8080/api/reponses/idquest/${id.id}`)
      .then(response => {
        console.log("ces la reponse",response.data)
        // setselectedreponse(response.data[0])
        settext(response.data[0].contenu)
      }).catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
  
      // settext(selectedreponse.contenu)
    setChanged(false);setshowdiv(true)}
      else settext(null)
  };

  const handleAnnuler = () => {
    setSelectedId(null);
    settext(null)
    setChanged(false);setshowdiv(false)
  };
  // ==============================================inserer une reponce==============================================================
  // Quand on tape dans un input
  const [selectedquestion,setselectedquestion]=useState([]);
  const [modifier,setmodifier]=useState(false);
  const handleChange1 = (e) => {
    setChanged(true); // appear when user changes anything
    settext(e.target.value)
    setFormData1({ ...formData1, [e.target.name]: e.target.value });
  };
  const [formData1, setFormData1] = useState({
    email: user.email,
    
  });
  const confirmer=async(emp)=>{
      // setChanged(false)
      // ✅ Crée une copie des données avec l'ID de la question associée
      setshowdiv(false)
      const dataToSend = {
        ...formData1,
        cne:emp.cne,
        idquest: emp.id, // ou 'id_question' selon ton backend
      };
      try {
      await axios.post(`http://localhost:8080/api/reponses`, dataToSend);
      setdialog(true);settypecuccess(3);

        await sleep(2000); // attend 2 seconde
      setdialog(false);setmodifier1(true);
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
    }
    
      setSelectedId(null);setselectedquestion(emp);setmodifier(true);setChanged(false);console.log("question choisi",dataToSend)
    

  }
  // ===============================si la modufication appliquer sur une reponce on doit mise a jour =======================================

  useEffect(() => {
    if (!modifier) return; // ⛔ do nothing unless modifier === true
    try {
      const dataToSend={
        contenu:selectedquestion.contenu,
        email:selectedquestion.email,
        cne:selectedquestion.cne,
        repondu:"oui"
      }
      axios.put(`http://localhost:8080/api/questions/${selectedquestion.id}`,dataToSend);
      setmodifier(false);
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l’ajout de l’emprunt ❌");
    }
    axios.get(`http://localhost:8080/api/questions/email/${user.email}`)
      .then(response => {
        setquestion(response.data);
        console.log(response.data)
      }).catch(error => {
        console.error("Erreur lors du chargement des livres :", error);
      });
  }, [modifier]);
  //============================================suppression d'une reponce===============================================
  const supprimer=async(emp)=>{
    setChanged(false)
    if(emp.repondu==="oui"){
    try{
      
    await axios.delete(`http://localhost:8080/api/reponses/idquest/${emp.id}`)
      }catch(error) {
        console.error("Erreur lors du chargement des livres :", error);
      }};
    try{
    await axios.delete(`http://localhost:8080/api/questions/${emp.id}`)
      setdialog(true);settypecuccess(2)
        await sleep(2000); // attend 2 seconde
      setdialog(false);
        setmodifier1(true);
      }catch(error) {
        console.error("Erreur lors du chargement des livres :", error);
      };
    await axios.get(`http://localhost:8080/api/questions/email/${user.email}`)
    .then(response => {
      setquestion(response.data);
      console.log(response.data)
    }).catch(error => {
      console.error("Erreur lors du chargement des livres :", error);
    });
  }
  //=======================================================================afficher une reponse=============================================
  const afficher=async(emp)=>{
          await axios.get(`http://localhost:8080/api/reponses/idquest/${emp.id}`)
          .then(response => {
            setselectedreponse(response.data[0]);
            console.log("hellllo : ",response.data)
            settext(response.data[0].contenu)
          }).catch(error => {
            console.error("Erreur lors du chargement des livres :", error);
          });
          await axios.get(`http://localhost:8080/api/professeurs/${emp.email}`)
          .then(response => {
            setnomprof(response.data);
            console.log("hello : ",response.data)
          }).catch(error => {
            console.error("Erreur lors du chargement des livres :", error);
          });
          setSelectedId(emp.id);
          // settext(selectedreponse)
  }
  const masquer=()=>{
          setSelectedId(null);
  }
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
        <li class="link"><a  class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/modules");
        }}>Modules</a></li>
        <li class="link"><a class="inlink" href="#" onClick={(e) => {
            e.preventDefault();
            navigate("/emprunts");
        }}>Emprunts</a></li>
        <li class="link"><a style={{color:"#2f7fda",borderBottom:"3px solid"}}  class="inlink" href="#" onClick={(e) => {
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
    
    {/* ========================================question reponse============================ */}
{/* question */}
{user.genre==="etu"?(
  <>
<h1 className="questitle">Posez vos questions ici et obtenez de l’aide de vos enseignants.</h1>
    <div className="question">
        <form onSubmit={handleSubmit}>
            <div>
                <label>Poser une question :</label>
                <textarea type="text" required name="contenu" onChange={handleChange}></textarea>
            </div>
            <div>
                <label>Destination :</label>
                <select name="email" required onChange={handleChange} type="text">
                <option>---</option>
                {prof.map((emp)=>(
                    <option>{emp.email}</option>
                ))}
                </select>
                <button type="submit">Envoyer</button>

            </div>
        </form>
        <div>
            <img src={quest}/>
        </div>
    </div>
    {/* la question posee par l'etudiant */}
    <div>
    
     {question.map((emp)=>(
      <>
    <div key={emp.id}  className="questionpose">
        <img src={logo1}/>
        <h1>{user.nom+" "+ user.prenom}</h1>
        <p>{emp.contenu}</p>
        {/* {emp.repondu==="oui" && <button onClick={()=>afficher(emp)}>Afficher la réponse</button>} */}
        {selectedId!==emp.id &&<button style={{visibility:emp.repondu==="oui"?"visible":"hidden"}} onClick={()=>afficher(emp)}>Afficher la réponse</button>}
    </div>
    {/* la reponce de l'ensienant */}
  {selectedId===emp.id &&
    <div className="reponcepose">
        <img src={logo1}/>
        <h1>Pr. {nomprof.nom} {nomprof.prenom}</h1>
        <p>{text}</p>
        <button onClick={()=>masquer()}>Masquer la réponse</button>

    </div>}</>
     ))}
    </div>
    {/* la reponce de l'ensienant
    <div className="reponcepose">
        <img src={logo1}/>
        <h1>Pr. ZARED KAMAL</h1>
        <p>Bonjour,<br/>
          Un multiplexeur 4→1 possède quatre entrées de données (D0, D1, D2, D3), deux lignes de sélection (S1 et S0) et une sortie Y. Le principe est que la sortie Y prend toujours la valeur d’une seule des entrées, en fonction de la combinaison des lignes de sélection.
          <br/>Si S1S0 = 00 → Y = D0
          <br/>Si S1S0 = 01 → Y = D1
          <br/>Si S1S0 = 10 → Y = D2
          <br/>Si S1S0 = 11 → Y = D3
          <br/>Donc, pour construire la table de vérité, tu écris toutes les combinaisons possibles de S1 et S0 (00, 01, 10, 11), puis tu indiques que Y prend la valeur de l’entrée correspondante.
          En résumé, la sortie copie simplement l’entrée sélectionnée par les deux bits de sélection</p>
        <button>Masquer la réponse</button>

    </div> */}
    </>
):(<>



    {/* =================================les composants pour le professeur=====================
    ============================================================================================ */}
    {/* les question pose par vos etudiants */}
    <h1 className="questitle">Consultez les questions de vos étudiants et apportez vos réponses.</h1>
    {/* la question de l'etudiant */}
    <div>
      {question.length>0?(
      question.map((emp)=>(
        etu.map((etu) => (
          emp.cne === etu.cne && (
        <>
        
    <div key={emp.id} className="questionens">
       <img src={logo1}/>
        <h1>{etu.nom} {etu.prenom}</h1>
        
        <p>{emp.contenu}</p>
        <div>
          {selectedId!==emp.id &&<button onClick={()=>supprimer(emp)}>Supprimer</button>}
          {selectedId!==emp.id &&<button onClick={() => handleRepondre(emp)}>{emp.repondu==="non"?"Répondre":"Afficher votre réponse"}</button>}

        </div>
    </div>
    {/* la case pour repondre */}
    {selectedId === emp.id &&
    <div ref={divRef} className="caserepondre">
        <textarea  name="contenu" value={text} required onChange={handleChange1}></textarea>
          <div>
        <button onClick={handleAnnuler}>{changed===false?"Masquer":"Annuler"}</button>
        {changed===true &&<button onClick={()=>confirmer(emp)}>{emp.repondu==="oui"?"Modifer":"Confirmer"}</button>}

        </div>
    </div>}</>)
  ))))):(
  <p className="aucunlivre">Aucune question n’a été posée.</p>)
  
  }
    </div>
    </>)}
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
<h1>
  {typecuccess === 1
    ? "Votre question a été envoyée avec succès !"
    : typecuccess === 2
    ? "La question a été supprimée avec succès !"
    : typecuccess === 3
    ? "Réponse envoyée avec succès !"
    : ""}
</h1>
        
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
export default Forum;