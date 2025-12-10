import React, { useState,useRef, useEffect } from "react";
import {useNavigate} from "react-router-dom"


function Test1(){
        const navigate=useNavigate();
    
    const aller=()=>{
        // navigate("/test");
    }
    return(<>
    <button onClick={aller}>aller</button>
    
    
    </>)
}
export default Test1