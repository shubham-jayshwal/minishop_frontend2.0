import React, { useContext } from'react'
import { ProductContext } from '../store/ProductStore'
import Cards from '../components/Cards'
const Home=()=>{
    const{ products }=useContext(ProductContext)

    console.log(products)
    return(
        <div >
            <h1 className='text-center my-5'>Home page</h1>



          
                 <Cards/>
            
        </div>
    )
}
export default Home
      
           
