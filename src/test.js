import React, { useState,useRef, useEffect } from "react";
import {useNavigate} from "react-router-dom"


function Test(){
        const navigate=useNavigate();
    const l=[1,2,3,4,5,6,7]
    const [nbr,setnbr]=useState(1)
        const [len,setlen]=useState(null)

    const [str,setstr]=useState("")
    useEffect(()=>{
          setstr("augmented"+nbr)  
    },[nbr])
    useEffect(()=>{
          setstr("sir t9awad"+nbr)
          setlen(l.length)  
    },[])
    const n=12
    return(<>
    <h1>{nbr}</h1>
    <h1>{str}</h1>
    <h>{len}</h>
    <button onClick={()=>setnbr(nbr+1)}>aller</button>
    </>);
}
export default Test;