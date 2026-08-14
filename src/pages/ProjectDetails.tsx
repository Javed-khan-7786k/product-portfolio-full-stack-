
import { useParams } from "react-router-dom";
import {Project} from "../data/projectData.json"
function ProjDetails() {
        const {id}=useParams()
    const data =Project.filter((t)=>t.id==parseInt(id));
    console.log(data)
 return(
    <>

      <div className="container-fluid mt-4 pt-5">

    <div className="container-fluid">
      <div className="row justify-content-center align-items-center">
        <div className="col-lg-12 text-center">
          <h1 className="display-4 text-capitalize text-warning">{data[0].name}</h1>
        </div>
      </div>

      <div className="row text-center align-items-center">

        <div className="col-lg-12 col-sm-12 w-100">
          <img src={data[0].img} className="img-thumbnail" style={{width:"650px", height:"350px"}}/>
          <p className="text-muted pt-1">{data[0].desc}</p>
        </div>
      </div>
    </div>
  </div>

{/* <!-- button -->
    <div>
        <div className="row ">
            <div className="col-lg-12 bg-light text-center">
                    <button className="btn btn-primary mx-4 mt-1 font-weight-light shadow-sm">
                        <a href="./update/project.html" style={{textDecoration: "none"}}><span
                                className="h5 text-light px-3">Edit</span></a>
                  
                    </button>
                    <button className="btn btn-danger mx-3  mt-1 font-weight-light shadow-sm">
                        <a href="#" style={{textDecoration: "none"}}><span
                                className="h5 text-light px-3">Delete</span></a>
                    </button>
            </div>
        </div>
        <div className="d-flex justify-content-center p-1">
            <button className="btn btn-link font-weight-light">
                <a href="/Project"><span >Back</span></a>
            </button>
        </div>
    </div> */}
<div className="d-flex justify-content-center p-1">
                <button className="btn btn-link font-weight-light">
                    <a href="/Project"><span ><button className="btn btn-primary px-3 " type="button">B a c k</button></span></a>
                </button>
            </div>
    
    </>
 )

}

export default ProjDetails;

