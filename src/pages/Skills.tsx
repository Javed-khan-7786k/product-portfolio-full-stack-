import { useState } from "react";
import { useEffect } from "react";
import Skillcomp from "../components/SkillCard";

import { skill } from "../data/skills";
function Skills(Data) {
  // console.log(search.search.length)
  const [SkillData, setSkillData] = useState(skill)
  
  // const [Data,setdata]=useState([
  //   {name:"Development",
  //   icon:"fa-desktop",
  //   desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero optio."},

  //   {name:"Design",
  //   icon:"fa-edit",
  //   desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero optio."},

  //   {name:"Creativity",
  //   icon:"fa-cogs",
  //   desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero optio."},

  // ])

  let filtered_data = Data.search_data(SkillData, Data.Data)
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
         <section>
           <div className="container-fluid">
             <div className="row">
               <div className="col-lg-12 mt-5 pt-4 text-center mb-3">
                 <h1 className="display-3 text-capitalize text-warning">skills</h1>
                 <p className="lead text-secondary">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero optio.</p>
                 <a href="./pages/skill.html" className="text-capitalize">Learn more</a>
               </div>
             </div>
             <div className="row text-center justify-content-center align-items-center">
              {
                filtered_data.map((s) => (
                  <Skillcomp data={s} />
                ))
              }



             </div>
           </div>
         </section>
      )

  }
}
export default Skills;































































// useEffect(() => {
//         setData(data);
//       }, [data]);