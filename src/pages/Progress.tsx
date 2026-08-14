import { useState } from "react";
import { data } from "../data/progress";
import Progress from "../components/ProgressBar";


function Progess(){

  const [Data,setdata]=useState(data)
  // const [Data,setdata]=useState(
  // [
  //   {name:"HTML",
  //   progress:"50%",
  //   color:" "},
    
  //   {name:"CSS",
  //   progress:"70%",
  //   color:"bg-danger"},
    
  //   {name:"JAVA SCRIPT",
  //   progress:"90%",
  //   color:"bg-warning"},

  //   {name:"BOOTSTRAP",
  //   progress:"95%",
  //   color:"bg-success"}
    
  // ])


  return(
      <section className="p-5">

    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-12 text-center mb-3">
          <h1 className="display-3 text-capitalize text-warning">progress

          </h1>
          <p className="lead text-secondary">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero
            optio.</p>
        </div>
      </div>
      <div className="row justify-content-center">
         {
            Data.map((p)=>(
              <Progress data={p}/>
            ))
          }
       
      </div>
    </div>

  </section>

  )
}
export default Progess;
