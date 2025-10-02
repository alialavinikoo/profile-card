import React from "react";
import ReactDOM from "react-dom/client"
import "./index.css"

const name = "Jonas Schmedtmann";
const description = "Full-stack web developer and teacher at Udemy. When not coding or preparing a course, I like to play board games, to cook (and eat), or to just enjoy the Portuguese sun at the beach."

function App() {
    return (
        <div className="card-container">
            <img src="jonas.jpeg" alt="avatar"></img>
            <CardData name={name} description={description} />
            <CardSkills skills={["java", "javascript", "salbdsaoasdibds", "web dev"]} />
        </div>
    )
}

function CardData(props) {
    return (
        <div className="card-data">
            <h3>{props.name}</h3>
            <p>{props.description}</p>
        </div>
    )
}

function CardSkills(props) {
    return (
        <div className="skills-container">
            <Skill skill={props.skills[0]} emoji="💪" color="blue" />
            <Skill skill={props.skills[1]} emoji="💪" color="red" />
            <Skill skill={props.skills[2]} emoji="💪" color="green" />
            <Skill skill={props.skills[3]} emoji="👶" color="blue" />
            <Skill skill={props.skills[3]} emoji="👶" color="blue" />
            <Skill skill={props.skills[3]} emoji="👶" color="blue" />
            <Skill skill={props.skills[3]} emoji="👶" color="blue" />
        </div>
    )
}

function Skill(props) {
    return (
        <div className="skill" style={{backgroundColor : props.color}}>
            <div>{props.skill}</div>
            <div>{props.emoji}</div>
        </div>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)