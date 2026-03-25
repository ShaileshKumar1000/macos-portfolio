import React from 'react'
import { Rnd } from 'react-rnd'
import "./win.scss"
const Macwin = ({ children, width = "40vw", height = "50vh", title = "shaileshkumar-zsh", onClose }) => {
    return (
        <Rnd
            default={
                {
                    width: width,
                    height: height,
                    x: 300,
                    y: 200
                }
            }
        >
            <div className="win">
                <div className="nav">
                    <div className="dots">
                        <div onClick={onClose} className="dot red"></div>

                        <div className="dot yellow"></div>
                        <div className="dot green"></div>
                    </div>
                    <div className="title"><p>{title}</p></div>

                </div>

                <div className="main-c">
                    {children}
                </div>
            </div>

        </Rnd>
    )
}

export default Macwin
