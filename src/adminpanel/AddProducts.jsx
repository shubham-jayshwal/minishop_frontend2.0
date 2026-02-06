import React, { useContext } from'react'
import { ProductContext } from '../store/ProductStore';

const AddProducts=()=>{
    const {setIsAdd}=useContext(ProductContext)
        return(
        <div className='container'>
            <h1 className='my-5'>Add Products</h1>
            <form className='mx-auto w-50 my-3 bg-dark p-3'>
                <input type="text" placeholder='Enter the Product Name'
                 className="form-control my-3" />
                 <input type="text" placeholder='Enter the Product Name'
                 className="form-control my-3" />
                 <input type="text" placeholder='Enter the Product Name'
                 className="form-control my-3" />

                  <button type="submit" onClick={()=>setIsAdd(false)}
                   className="btn btn-primary px-5">Add</button>
                 


            </form>
        </div>
    )
}
export default AddProducts;