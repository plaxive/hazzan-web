


import "./style/section.css"


const Skill = () => {

    const skills = [
    {
        class: "fa-brands fa-html5",
        type: "red"
    },
    {
        class: "fa-brands fa-css",
        type: "blue"
    },
    {
        class: "fa-brands fa-js",
        type: "yellow"
    },
    {
        class: "fa-brands fa-node-js",
        type: "green"
    },
    {
        class: "fa-solid fa-code",
        type: "orange"
    },
    {
        class: "fa-brands fa-react",
        type: "blue"
    },
]
  return (
    <div className="container skill-wrapper">
      <h4>My Tool</h4>
      <div className="skill-container">
        {skills.map((icon, i) => (
            <div className="skill" key={i}>
              <i className={`${icon.class} ${icon.type}`}></i>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Skill
