
import {BrowserRouter, Routes,Route} from 'react-router-dom'
import Home from'./pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Admin from'./adminpanel/Admin'
import Navigation from './components/Navigation'
import { IoMdStarOutline } from "react-icons/io";

import AdminProductslist from'./adminpanel/AdminProductsList'
import ProductContextProvider from './store/ProductStore'
import { useEffect } from 'react'
import ProductDetails from './pages/ProductDetails'
import Carts from './components/Carts'


const App=()=>{

    useEffect(()=>{
        document.body.setAttribute("data-bs-theme","dark")
    },[])
    return(
        <BrowserRouter>
        <Navigation/>


        
        <ProductContextProvider>
            <Routes>
                <Route path={'/'}  Component={Home}></Route>
                <Route path={'/About/'}  element={<About/>}></Route>
                <Route path ={'/Contact/'} element={<Contact/>}></Route>
                 <Route path ={'/Admin/'} element={<Admin/>}></Route>
                  <Route path ={'/details/:id/'} element={<ProductDetails/>}></Route>
                   <Route path ={'/carts/'} element={<Carts/>}></Route>

            </Routes>
            </ProductContextProvider>
        </BrowserRouter>
    );
}; 
export default App