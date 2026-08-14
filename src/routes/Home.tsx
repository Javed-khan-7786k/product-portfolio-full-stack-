
import Hero from "../components/Hero"
// import Skill from "../Skill"
// import Project from "../Project"
// import Team from "../Team"
// import Contact from "../Contact"

// Data import
import { Content,content2,desc,btn1,btn2 } from "../data/hero"





function Home() {
  return (
    <>
      <Hero Content={Content} content2={content2} desc={desc} btn1={btn1} btn2={btn2} />
      {/* <Skill/>
      <Project/>
      <Team/>
      <progress/>
      <Contact/> */}
    </>
  )
}
export default Home
 
  
  
  
