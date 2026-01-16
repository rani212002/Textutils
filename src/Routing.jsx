import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import About from './pages/About'
import TextForm from './components/TextForm'
function Routing() {
  return (
    <>
      <Routes>
        {/* A parent route can use an <Outlet /> to render child routes */}
        <Route path="/" element={<Layout />}>
          {/* Index route matches the parent path exactly */}
           <Route index element={<Home />} />
          <Route path="/textform" element={<TextForm Heading="Enter the text for analyze"/>} />
          <Route path="/about" element={<About/>} />
           {/* <Route path="contact" element={<Contact />} />  */}
        </Route>
      </Routes>
    </>
  )
}

export default Routing
