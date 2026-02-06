import { useContext, useState } from "react"
import AdminProductsList from "./AdminProductsList"
import { Link } from 'react-router-dom'
import AddProducts from "./AddProducts"
import { ProductContext } from "../store/ProductStore"

 const Admin =()=>{
    
  const {isAdd,setIsAdd}= useContext(ProductContext)
    return(
        <div>
            <h1 className="my-3 ">WELCOME to Admin Panel....</h1>
           {! isAdd &&       <button  onClick={()=>setIsAdd(true)} 
             className="btn btn-success 
            ">Add</button>}
              <hr/>
          {(isAdd)?<AddProducts/>:  <AdminProductsList/>}
          
        </div>
    )
 }
 export default Admin