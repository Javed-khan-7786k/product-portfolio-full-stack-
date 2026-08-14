// import { useState } from "react"
import { useState } from "react"
import ProjectComp from "../components/ProjectCard"
import data from "../data/projects.json"



function Project(Data) {
  const [projdata, setprojdata] = useState(data.Project)

  // const[projdata,setdata]=useState(
  // [
  //   [
  //   "Project one",
  //   "images/project-1.jpg",
  //   "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora maiores id magnam?"
  //   ]
  //   ,
  //   [
  //   "Project two",
  //   "images/project-2.jpg",
  //   "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora maiores id magnam?"]
  //   ,
  //   [
  //   "Project three",
  //   "images/project-3.jpg",
  //   "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora maiores id magnam?"]
  //   ,
  //   [
  //   "Project four",
  //   "images/project-4.jpg",
  //   "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora maiores id magnam?"]
  // ])


  let filtered_data = Data.search_data(projdata, Data.Data)
  if (Data.Data.length > 0 && filtered_data == 0) {
    return (<>
      <div className="container pt-5 d-flex align-items-center justify-content-center" style={{ height: "70vh" }}>
        <p className=" ">
          <span className=" p-auto text-danger display-3 ">
            <span className="d-flex justify-content-center display-5 fs-3 align-items-center">Oops!</span>
            <span className="d-flex justify-content-center lead h-3 fs-3 "> Data Not Found</span>
          </span>
        </p>

      </div>

    </>)

  }
  else{

    return (
              <div className="container-fluid mt-5 pt-2">
          <div className="row">
            <div className="col-lg-12 text-center mb-3">
              <h1 className="display-3 text-capitalize text-warning">project</h1>
              <p className="lead text-secondary">em ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero optio.</p>
              <a href="#" className="text-capitalize">learn more</a>
            </div>
          </div>

          <div className="row text-center">
            {
              filtered_data.map((p) => (
                <ProjectComp data={p} />

              ))
            }
          </div>
        </div>
      )

  }
}
export default Project
