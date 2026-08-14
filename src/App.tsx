import { BrowserRouter, Routes, Route, data } from "react-router-dom";
import { Content, content2, desc, btn1, btn2 } from "./data/hero"//data
import Hero from "./components/Hero"
import Skill from "./pages/Skills"
import Project from "./pages/Projects"
import Team from "./pages/Team"
import Nav from "./components/Navbar";
import Contact from "./pages/Contact"
import Home from "./routes/Home";
import Footer from "./components/Footer";
import Team_pages from "./pages/TeamDetails";
import skill_Details from "./pages/SkillDetails";
import ProjDetails from "./pages/ProjectDetails";
import { useState } from "react";
// import Project from "./pages/Projects";




// import ProjectComp from "./components/ProjectCard";
// import data from "./data/projects.json"
// testjson with id
// import { TeamData } from "./data/team";
// import Data from "./data/projectData.json"
function App() {
    function search_data(raw_data,search_data){
        return raw_data.filter(d => d.name.toLowerCase().startsWith(`${search_data}`))
    }
    

    const [searchTerm, setsearchTerm] = useState("")
    function get_search (e) {
        setsearchTerm(e.target.value.toLowerCase())
    }
    // console.log(searchTerm)

    return (
        <>
            <BrowserRouter>
                <Nav Search={get_search} />
                <Routes>
                    <Route path="/" Component={Home} />
                    <Route path="/Banner" element={<Hero Content={Content} content2={content2} desc={desc} btn1={btn1} btn2={btn2} />} />
                    <Route path="/Skill" element={<Skill Data={searchTerm} search_data={search_data}/>} />
                    <Route path="/Project" element={<Project Data={searchTerm} search_data={search_data}/>} />
                    <Route path="/Team" element={<Team Data={searchTerm} search_data={search_data}/>}/>
                    <Route path="/Contact" Component={Contact} />
                    <Route path='Team/:id' Component={Team_pages} />
                    {/* <Route path='Team/:id' Component={Team_pages } /> */}
                    <Route path='Skill/:id' Component={skill_Details} />
                    <Route path='projectData/:id' Component={ProjDetails} />



                    {/* <Route path={`/ProjectOne`} element={<ProjectComp{} />} /> */}
                    {/* <Route path="/project" Component={<Hero/>}/>  need more optimization*/}
                </Routes>
            </BrowserRouter>
            <Footer />
        </>)
}
export default App;
