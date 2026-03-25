import React from 'react'
import Macwin from './Macwin'
import "./res.scss"

const Res = ({ onClose }) => {
  return (
    <div>
      <Macwin title="Resume" onClose={onClose}>
        <div className="res-win">
            <iframe src="/resume.pdf" frameBorder="0"></iframe>
        </div>
      </Macwin>
    </div>
  )
}

export default Res
