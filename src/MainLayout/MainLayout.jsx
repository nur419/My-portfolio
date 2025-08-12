
import Footer from '../components/Footer'
import { Outlet } from 'react-router'
import NavBar from '../components/NavBar'

const MainLayout = () => {
  return (
    <div>
       <NavBar/>
       <Outlet/>
       <Footer/>
    </div>
  )
}

export default MainLayout
