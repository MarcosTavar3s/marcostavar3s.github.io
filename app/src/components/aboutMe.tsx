import "./styles/aboutMe.css"
import logo from "/home/marcos/Downloads/ChatGPT Image Jan 9, 2026, 12_54_14 PM.png"

function AboutMe(){
    return (
        <div className="aboutMe">
            <div>
                <img src={logo} height={500} alt="Marcos Aurélio" /> 
            </div>
            <p>LOREM IPSUM</p>
        </div>
    )
}

export default AboutMe