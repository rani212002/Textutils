import {React,useState} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Alert from '../components/Alert'
import { Outlet } from "react-router";
import { useSelector } from 'react-redux'


function Layout() {
  const[alert,setalert]=useState()

   const showalert = (msg,type)=>{
    setalert({
      msg:msg,
      type:type
    })
    setTimeout(() => {
      setalert(null)
    }, 2000);
   }
     const theme = useSelector(state=>state.theme)
  return (
    <div className={`bg-${theme} ${theme === 'dark' ? 'text-light' : 'text-dark'}`}>
      <Navbar showalert={showalert}/>
        <Alert  alert={alert}/>
       <Outlet/>
      <Footer/>
    </div>
  )
}

export default Layout
