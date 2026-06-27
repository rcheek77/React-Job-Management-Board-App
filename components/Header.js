import Logo from "../images/logo.jpg"
import { AppForm } from "./AppForm"
import React from "react"
import '../components/Appform.css';

export const Header = ()=> {
    
    
    return (
    <>

    <header className="headtop">
        <img src={Logo} alt = 'Logo' style={{width: 200}}></img>
        <AppForm/>
    </header>

    
    </>      
    )
}