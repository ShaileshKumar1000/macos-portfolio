import { useEffect } from 'react'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import "./note.scss"
import { useState } from 'react'
import Markdown from 'react-markdown'

import Macwin from './Macwin'



const Note = ({ onClose }) => {
    const[markdown , setMarkdown] =useState(null)

    useEffect(()=>{
        fetch("/note.txt")
        .then(res => res.text())
        .then(text => setMarkdown(text))
    },[])
  return (
    <Macwin title="Notes" onClose={onClose}>
        <div className="note-win">

            {markdown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark}>{markdown}</SyntaxHighlighter>:<p>loading.....</p>}
        </div>
    </Macwin>
  )
}

export default Note
