
// Counter State

import { useState } from "react";

export const useCounter = () =>{
    const[count,setCount] = useState(0)

    function increment(){
        setCount(prev => prev + 1)
        
    }

    function decrement(){
        setCount(prev => {
            if(prev <= 0){
                return 0
            }
            return prev -1

        });
    }

    function reset(){
        setCount(0)
    }

    return {count,increment,decrement,reset}

}






