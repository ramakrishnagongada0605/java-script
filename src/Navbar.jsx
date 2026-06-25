import() from "react-router-dom";
import Home from'./Home'
import About from'./About'
import Contact from'./Contact'
import Login from'./Login';
import { Link } from 'react-router-dom';

export default function Navbar(){
    return (
        <>
        <link to="/home">Home</link>
        <link to="/about">About</link>
        <link to="/contact">Contact</link>

        <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/login" element={<Login/>} />
        </Routes>

        </>
    )
}


