import React from 'react'
import "./doc.scss"
const Dock = ({ winstate, setwinstate }) => {
  return (
    <footer className='doc'> 
        <div 
        onClick={()=>{setwinstate(state=>({...state,github:true}))}}
        
        className="icon git"><img src="\doc-icons\github.svg" alt="" /></div>
        <div 
        onClick={()=>{setwinstate(state=>({...state,note:true}))}}
        className="icon note"><img src="\doc-icons/note.svg" alt="" /></div>
        <div 
        onClick={()=>{setwinstate(state=>({...state,res:true}))}}
        className="icon pdf "><img src="\doc-icons/pdf.svg" alt="" /></div>
        <div 
        onClick={()=>{window.open("https://calendar.google.com/calendar/u/0/r","_blank")}}
        className="icon calender"><img src="/doc-icons/calender.svg" alt="" /></div>
        <div 
        onClick={()=>{setwinstate(state=>({...state,spotify:true}))}}
        className="icon spotify "><img src="/doc-icons/spotify.svg" alt="" /></div>
        <div  
        onClick={()=> {
            window.open("mailto:shailesh.shailendra3@gmail.com")
        }}
        className="icon mail "><img src="/doc-icons/mail.svg" alt="" /></div>
        <div 
        onClick={()=>{window.open("https://www.linkedin.com/in/shailesh-kumar-18354321b/","_blank")}}
        className="icon link"><img src="/doc-icons/link.svg" alt="" /></div>
        <div 
        onClick={()=>{setwinstate(state=>({...state,cli:true}))}}
        className="icon cli"><img src="/doc-icons/cli.svg" alt="" /></div>
    </footer>

  )
}

export default Dock
