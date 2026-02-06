import React, { useContext } from 'react'
import ProductContextProvider, { ProductContext } from '../store/ProductStore'


const AdminProductsList =()=>{


    const{products}=useContext(ProductContextProvider)

    console.log(products)
    return(
        <>
            <table className="table">
  <thead>
    <tr>
      <th scope="col">Id</th>
      <th scope="col">Title</th>
      <th scope="col">Brand</th>
      <th scope="col">Price</th>
    </tr>
  </thead>
  <tbody>
    
    
    {products.map((product)=>(
        <tr>
      <th scope="row">{product.id}</th>
      <td>{product.title}</td>
      <td>{product.brand}</td>
      <td>${product.price}</td>
    </tr>
    ))}
    
  </tbody>
</table>
        </>
    )
} 
export default AdminProductsList 