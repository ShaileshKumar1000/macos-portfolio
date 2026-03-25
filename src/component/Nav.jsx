import React from 'react'
import "./nav.scss"
import DT from './DT'


const Nav = () => {
  return (
    <nav>

        <div className="left">
            <div className="apple">
                <img src="./navbar-icons/apple.svg" alt="" />
            </div>
            <div className="nav-item">
                <p>Shailesh</p>

            </div>
            <div className="nav-item">
                <p>File</p>
                
            </div>
            <div className="nav-item">
                <p>Window</p>
                
            </div>
            <div className="nav-item">
                <p>terminal</p>
                
            </div>
        </div>
        <div className="right">
            <div className="nav-icon">
                <img src="/navbar-icons/wifi.svg" alt="" />
            </div>
            <div className="nav-item">
                <DT />
            </div>

        </div>
        


    </nav>
  )
}

export default Nav
