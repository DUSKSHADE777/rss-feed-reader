import { useState,useCallback } from "react";
import type { Theme } from "../types/types";
 export function useTheme() 
 {
    const [DLmode, setDLmode] = useState<Theme>("Dark");
    document.body.classList.toggle("light-mode",DLmode==="Light");

    const toggleTheme=useCallback(()=>{setDLmode((item)=>(item==="Dark"?"Light":"Dark"))},[])
    return {DLmode,toggleTheme}
 }