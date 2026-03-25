import React, { useState } from 'react'
import "./app.scss"
import Dock from './component/Dock'
import Nav from './component/Nav'
import Github from './windows/Github'
import Note from './windows/Note'
import Res from './windows/Res'
import Spotify from './windows/Spotify'
import Cli from './windows/Cli'
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs'




const App = () => {


  const [winstate,setwinstate] =useState({
    github:false,
    note:false,
    res:false,
    spotify:false,
    cli:false

  })
  const closeWindow = (window) => {
    setwinstate(state => ({ ...state, [window]: false }))
  }

  return (
   <main>
    <Nav />
    <Dock  winstate ={winstate} setwinstate ={setwinstate}  />

    
    {winstate.github &&  < Github  onClose={() => closeWindow('github')} />}
    {winstate.note && <Note onClose={() => closeWindow('note')}  />}
    { winstate.res && <Res onClose={() => closeWindow('res')} />}
    
    {winstate.spotify && <Spotify onClose={() => closeWindow('spotify')} />}




  

    {winstate.cli &&  <Cli  onClose={() => closeWindow('cli')}/>}

   


 


    

   </main>
  )
}

export default App
