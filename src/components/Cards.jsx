import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ProductContext } from '../store/ProductStore'

const Cards = () => {

  const {products} =useContext(ProductContext)
  return (
    < div className="d-flex  flex-wrap justify-content-evenly align-items-center ">

        {
          products.map(product=>(
              
                <div key={product.id} className="card my-3" style={{width: "18rem"}}>
          <img src={product.images[0]}className="card-img-top" style={{height: "15rem"}} alt="..."/>
          <div className="card-body">
            <h5 className="card-title">{product.title.slice(0,20)}</h5>
            <small className="text-info">Category:{product.category}
              
            </small>
            <div className="card-text d-flex justify-content-between"> 
              <p>Brand:{product.brand} 
                </p>  ${product.price}
              
              </div>
            <Link to={`/details/${product.id}`} className="btn btn-light w-100">View Details</Link>
          </div>
        </div>
          ))
        }

            
            
    </div>
  )
}

export default Cards
