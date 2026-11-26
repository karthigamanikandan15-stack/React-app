import {BrowserRouter, Routes, Route} from "react-router-dom"
import Login from "./Login.jsx";
import Home from "./Home.jsx";
import Footer from"./Footer.jsx";
import Navigation from "./Navigation.jsx"
import Services from "./Services.jsx"
import Contact from "./Contact.jsx"

function App() {
    return (
        <>
        <BrowserRouter>
        <Navigation />
        <Routes>
            <Route path="/" element={<Login />}/>
            <Route path="/login" element={<Login />} />
            <Route path="/services" element={<Services/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="/home" element={<Home />} />
        </Routes>
        <Footer/>
        </BrowserRouter>
       {/* <h3 style={{ color: "purple" }}>WELCOMES YOU ALL</h3>
         <Login /> */}
        </>
    );
}

export default App;