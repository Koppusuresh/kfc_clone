import { Component } from "react";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import Footer from "./components/Footer";
import About from "./components/About";

export class Kfcfiles extends Component{
    render(){
        return <>
            <Navbar/>
            {/* <About/> */}
            <Menu/>
            <Footer/>
        </>
    }
}