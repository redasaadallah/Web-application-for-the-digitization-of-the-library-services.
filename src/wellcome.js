import './App.css';
import logo from "./logo1.png"
import cover from "./cover1.jpg"
import {useNavigate} from "react-router-dom"

function Wellcome(){
    const navigate=useNavigate();

    const onStart=()=>{
        navigate("/connect");
    }
    return(
     <>
    <img className='cover' src={cover}/>
    <div className="App">
      <img width="300vw" src={logo} />
      <h1 className='un'>Accédez à votre bibliothèque en ligne</h1>
      <h1 className='deux'>MyLibrary est une application web conçue pour faciliter la gestion et la réservation de livres dans la bibliothèque de votre faculté.</h1>
      <button onClick={onStart} className='commencer'>Se connecter</button>
    </div>
    </>   
    );
}
export default Wellcome;