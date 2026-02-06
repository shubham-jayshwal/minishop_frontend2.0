import { createContext, useEffect, useReducer,useState } from "react"
import axios from 'axios'

export const ProductContext =createContext({});



const reducer=(state,action)=>{
    switch (action.type) {
        case "set-products":
             return action.payload;
             break;
        default:
            return state;
            break;
    }
}





const ProductContextProvider= ({children})=>{


const [products,dispatch]=useReducer(reducer,[])
const [isAdd,setIsAdd]= useState(true)
    
useEffect(()=>{
    const fetchData=async()=>{
        const res= await axios.get("https://dummyjson.com/products")
       
        
        dispatch({
            type:"set-products",
            payload:res.data.products,
        });
   
    }
    fetchData()

},[])
    return(
        <ProductContext.Provider value={{
            products,
            isAdd,
            setIsAdd
        }}>
            {children}
        </ProductContext.Provider>
    
    )
}
export default ProductContextProvider