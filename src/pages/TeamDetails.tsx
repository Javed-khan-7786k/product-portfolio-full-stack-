
import { useParams } from "react-router-dom";
import { TeamData } from "../data/team"
function Team_pages() {
        const {id}=useParams()
    const data =TeamData.filter((t)=>t.id==parseInt(id));
    // console.log(data)
    return (
        <>
            <section className="mt-4 pt-5">
                <div className="row">
                    <div className="col-lg-12 text-center">
                        <h1 className="display-4 text-capitalize text-warning">Team</h1>
                        <p className="font-italic text-secondary">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id
                            libero
                            optio.</p>
                    </div>
                </div>
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-sm-4  text-center justify-content-center"></div>
                        <div className="col-sm-4  text-center justify-content-center">
                            <div className="card">
                                <img src={data[0].img}  className="card-img-top"/>
                                    <div className="card-body">
                                        <div>
                                            <h3 className="text-muted h6">
                                                {data[0].name}
                                            </h3>
                                        </div>
                                        <div className="card-subtitle">
                                            <p className=" text-secondery">{data[0].desc}</p>
                                        </div>
                                        <div className="text-right">
                                            <a href="#"><i className="fab fa-facebook   mx-1"></i></a>
                                            <a href="#"><i className="fab fa-twitter  mx-1"></i></a>
                                            <a href="#"><i className="fab fa-youtube text-danger  mx-1"></i></a>
                                        </div>
                                    </div>
                            </div>
                        </div>
                        <div className="col-sm-4  text-center justify-content-center"></div>
                    </div>


                </div>
          
        

            {/* < !--button --> */ }
            < div >
            {/* <div className="row">
                <div className="col-lg-12  text-center">
                    <button className="btn btn-primary mx-5 px-4 mt-1 font-weight-light shadow-sm">
                        <a href="./update/team.html" style={{textDecoration: "none"}}><span
                            className="h5 text-light">Edit</span></a>

                    </button>
                    <button className="btn btn-danger mx-5  mt-1 font-weight-light shadow-sm">
                        <a href="#" style={{textDecoration: "none"}}><span
                            className="h5 text-light">Delete</span></a>
                    </button>
                </div>
            </div> */}
            <div className="d-flex justify-content-center p-1">
                <button className="btn btn-link font-weight-light">
                    <a href="/Team"><span ><button className="btn btn-primary px-3 " type="button">B a c k</button></span></a>
                </button>
            </div>
        </div >

    </section >

        </>
    )

}

export default Team_pages;













































// import { TeamData } from "../data/team"

// // function Team_pages (){
//     const {id}=useParams()
//     const member =TeamData.filter((t)=>t.id==parseInt(id));
//     // console.log(Id)
//     console.log(member)
// return(
//     <>
//     <section className="mt-4 pt-5">
//                 <div className="row">
//                     <div className="col-lg-12 text-center">
//                         <h1 className="display-4 text-capitalize text-warning">Team</h1>
//                         <p className="font-italic text-secondary">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id
//                             libero
//                             optio.</p>
//                     </div>
//                 </div>
//                 <div className="container-fluid">
//                     <div className="row">
//                         <div className="col-sm-4  text-center justify-content-center"></div>
//                         <div className="col-sm-4  text-center justify-content-center">
//                             <div className="card">
//                                 <img src="../images/team1.jpg"  className="card-img-top"/>
//                                     <div className="card-body">
//                                         <div>
//                                             <h3 className="text-muted h6">
//                                                 michal
//                                             </h3>
//                                         </div>
//                                         <div className="card-subtitle">
//                                             <p className=" text-secondery">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id libero optio.</p>
//                                         </div>
//                                         <div className="text-right">
//                                             <a href="#"><i className="fab fa-facebook   mx-1"></i></a>
//                                             <a href="#"><i className="fab fa-twitter  mx-1"></i></a>
//                                             <a href="#"><i className="fab fa-youtube text-danger  mx-1"></i></a>
//                                         </div>
//                                     </div>
//                             </div>
//                         </div>
//                         <div className="col-sm-4  text-center justify-content-center"></div>
//                     </div>
//                 </div>
        
      
//              {/* < !--button --> */ }
//             < div >
//            <div className="row">
//                <div className="col-lg-12 bg-light text-center">
//                    <button className="btn btn-primary mx-5 mt-1 font-weight-light shadow-sm">
//                        <a href="./update/team.html" style={{textDecoration: "none"}}><span
//                            className="h5 text-light">Edit</span></a>
//                    </button>
//                    <button className="btn btn-danger  mx-5 mt-1 font-weight-light shadow-sm">
//                        <a href="#" style={{textDecoration: "none"}}><span
//                            className="h5 text-light">Delete</span></a>
//                    </button>
//                </div>
//            </div>
//            <div className="d-flex justify-content-center p-1">
//                <button className="btn btn-link font-weight-light">
//                    <a href="/Team"><span >Back</span></a>
//                </button>
//            </div>
//        </div >

//     </section >

//     </>
// )


// }
// export default Team_pages
