
import React,{useContext,useState} from "react";
import Wellcome from "./wellcome"
import Connect from "./Connect"
import Inscriretu from "./Inscrireetu"
import Inscrirens from "./Inscrireens" 
import Home from "./Home"
import Profil from "./Profil"
import Modules from "./Modules";
import Emprunts from "./Emprunts";
import Forum from "./Forum";
import { BrowserRouter, Routes, Route } from "react-router-dom"; // ← make sure to import these
import ProtectedRoute from "./ProtectedRoute";
import Test from "./test.js"
import Test1 from "./test1.js"

function App() {
  const [step, setstep]=useState(1);
  return (
    <>
    <Routes>
      <Route path="/" element={<Wellcome/>} />
      <Route path="/connect" element={<Connect />} />
      <Route path="/inscriretu" element={<Inscriretu />} />
      <Route path="/inscrirens" element={<Inscrirens />} />
      <Route path="/home" element={<ProtectedRoute>
                                    <Home />
                                   </ProtectedRoute>}/>
      <Route path="/profil" element={<ProtectedRoute>
                                    <Profil />
                                   </ProtectedRoute>}/>
      <Route path="/modules" element={<ProtectedRoute>
                                    <Modules />
                                   </ProtectedRoute>}/>
      <Route path="/emprunts" element={<ProtectedRoute>
                                    <Emprunts />
                                   </ProtectedRoute>}/>
      <Route path="/forum" element={<ProtectedRoute>
                                    <Forum />
                                   </ProtectedRoute>}/>
      {/* <Route path="/test" element={
                                    <Test />
                                  }/>
      <Route path="/reda" element={
                                    <Test1 />
                                   }/> */}
    </Routes>



    {/* {step===1 && <Wellcome onStart={()=>{alert("it works");setstep(2);
      alert("it works");}
    } />}
      {step===2 && <Connect onStart={()=>setstep(3)} home={()=>setstep(5)}/>}
        {step===3 && <Inscriretu onStart={()=>setstep(4)} onConnect={()=>setstep(2)} success={()=>setstep(2)}/>}
          {step===4 && <Inscrirens onStart={()=>setstep(3)} onConnect={()=>setstep(2)}/>}
            <BrowserRouter>
            <Routes>
              <Route path="./home" element={<Home/>}/>

            </Routes>
            </BrowserRouter> */}
    </>
  );
}

export default App;
