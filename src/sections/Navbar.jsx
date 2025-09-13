import React from "react";
import {useState} from "react";
import Svg from "./svg";
import { navLinks } from "../constants/index";

const NavItems = ({onclick = ()=>{}})=>{
    return(
        <ul className="nav-ul" >
            {
                navLinks.map(({id ,href ,name}) => (
                <li key = {id} className="nav-li">
                    <a href={href} className="nav-li_a" onClick={()=>{}}>
                        {name}
                    </a>
                </li>
                ))
            }
            
        </ul>
    )
}
 const Navbar = ()=>{
    const[isOpen , setItOpen] = useState(false);
    const toggleMenu = ()=>{
        console.log("hello");

        if(isOpen){
            setItOpen(false);
        }
        else{
            setItOpen(true);
        }
    }
    const closeMenu = ()=>{
        if(isopen){
            setItOpen(false);
        }else{
            setItOpen(true);
        }
    }
    return(
        <>
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90">
       

        <div className=" max-w-7xl mx-auto ">
            <div className="flex justify-between items-center py-4 mx-auto c-space">
                {/* mylogo */}
                <a href="/" className="text-neutral-400 font-bold text-xl hover:text-white transition-colors">
               Vikas
                </a>
                <button onClick = {toggleMenu} className="sm:hidden  flex focus:outline-none hover:text-white text-natural-400">
                    <img src={ isOpen ? "assets/close.svg" : "assets/menu.svg"} alt="toggle" className="w-6 h-6" 
                    
                     />
                </button>
                <nav className="sm:flex hidden">
                    <NavItems/>

                </nav>
            </div>
        </div>
        <div className={`nav-sidebar ${isOpen ? 'max-h-screen': 'max-h-0'}`}>
            <nav className="p-5">
                <NavItems onClick ={closeMenu}/>
            </nav>
        </div>
    </header>
    
    </>
    );
}

export default Navbar;
