import { TeamData } from "../data/team";
import Teamcom from "../components/TeamCard";
import { useState } from "react";
// import Team_pages from "./TeamDetails";


function Team(data) {
  const [Teamdata, setteamdata] = useState(TeamData);

  let filtered_data = data.search_data(Teamdata, data.Data)
  console.log(filtered_data)
  if (data.Data.length > 0 && filtered_data == 0) {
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
         <section className="mt-5 p-2">
           <div className="row">
             <div className="col-lg-12 text-center mb-3">
               <h1 className="display-3 text-capitalize text-warning">
                 Team
               </h1>
               <p className="lead text-secondary">
                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero optio.
               </p>
             </div>
           </div>

          <div className="container-fluid">
            <div className="row">
              {filtered_data.map((t) => (
                <Teamcom data={t} />
              ))
              }

            </div>
          </div>
        </section>
      )

  }

}

export default Team;
