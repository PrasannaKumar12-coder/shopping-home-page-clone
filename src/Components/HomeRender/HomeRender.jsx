import HeroCarousel from "../Home/HeroCarousel/HeroCarousel"
import Navbar from "../Home/Navbar/Navbar"
import Product from "../Product/Product"
import './HomeRender.css'

const HomeRender=()=>{
    return(
        <>
        <Navbar/>
        <section id="Home" ><HeroCarousel/></section>
        <section><Product/></section>
        </>
    )
}
export default HomeRender