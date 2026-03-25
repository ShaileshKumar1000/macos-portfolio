import React from 'react'
import Macwin from './Macwin'
import githubData from "../assets/github.json" 
import "./github.scss"
const GitCard =  ({
data = {id:1,image:"",title:"",description:"",tags:[],repoLink:"",demoLink:""} }) =>{
    return <div className="card">
        <img src={data.image} alt="" />
        <h1>{data.title}</h1>
        <p className='dec'>{data.description}</p>


        <div className="tags">
            {data.tags.map((tag,index)=> <p className='tag' key={index}>
                {tag}
            </p>)}
        </div>
        <div className="urls">

            <a href={data.repoLink}>Repository</a>
            {data.demoLink && <a href={data.demoLink}> Demo link</a> }
        </div>
    </div>
    
}
const Github = ({ onClose }) => {
  return (
  <Macwin title="Github - Projects" onClose={onClose}>

    <div className="cards">
        {githubData.map(project =>{
            return <GitCard data ={project} key={project.id}/>
        })}
    </div>


  </Macwin>
  )
}

export default Github
