import React from "react";
import { useDispatch,useSelector } from 'react-redux'
import { bindActionCreators } from 'redux'
import { actionCreators } from '../states'
function Navbar(props) {

  const dispatch = useDispatch()
  const {lighttheme,darktheme} = bindActionCreators(actionCreators,dispatch)
  const theme = useSelector(state=>state.theme)
  
  const onChange = (e) => {
    console.log(e.target.checked)
    if(e.target.checked===true)
    { 
       darktheme('true')
       props.showalert(`${theme}`+"mode has been enabled","success")
       document.title="Text Utils : Dark now"
       setTimeout(() => {
       document.title="Text Utils is Amazing"
       }, 3000);
        setTimeout(() => {
       document.title="Install Text Utils is Amazing"
       }, 2000);
    }else
    {
       lighttheme('true')
       props.showalert(`${theme}`+"mode has been enabled","success")
       document.title="Text Utils : Light now"
         setTimeout(() => {
       document.title="Text Utils is Amazing"
       }, 3000);
        setTimeout(() => {
       document.title="Install Text Utils is Amazing"
       }, 2000);

    }
  }
  return (
    <div>
      <nav className={`navbar navbar-expand-lg navbar-${theme} bg-${theme}`}>
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Navbar
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/textform">
                  TextForm
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about">
                  About
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Dropdown
                </a>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li>
                    <a className="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link disabled"
                  href="#"
                  tabindex="-1"
                  aria-disabled="true"
                >
                  Disabled
                </a>
              </li>
            </ul>
            
            <div className="d-flex mx-2">
              <p className="text-dark mt-2">Light</p>
              <div class="form-check form-switch mt-2">
                <input class="form-check-input" onChange={onChange} type="checkbox" id="flexSwitchCheckDefault" />
              </div>
              <p className="text-dark mt-2">Dark</p>
            </div>

          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
