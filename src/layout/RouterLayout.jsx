import Footer from "../components/Footer"
import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
const RouterLayout = () => {
  return (
    <>
        <header>
            <Navbar/>
        </header>
        <main>
            <Outlet/>
        </main>
        <footer>
            <Footer/>
        </footer>
    </>
  )
}

export default RouterLayout