import "./home.css"
import Navbar from "../../components/Navbar/Navbar.jsx"
import Header from "../../components/header/Header.jsx"
import Featured from "../../components/featured/featured.jsx"
import Footer from "../../components/footer/Footer.jsx"
const home =()=>{
    return(
        <div>
            <Navbar />
            <Header />
            <div className="homeContainer"><Featured/>
             {/* <h1 className="homeTitle">Browse by property type</h1>
       
        <h1 className="homeTitle">Homes guests love</h1>
         */}
        
        <Footer/>
            </div>
        </div>
    )
}
export default home