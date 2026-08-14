import { useParams } from "react-router-dom";
import { skill } from "../data/skills";
function skill_Details() {
    const { id } = useParams();
    const data = skill.filter((t) => t.id == parseInt(id))
    return (
        <>
            {/* <!-- skill  seection --> */}
            <section className="bg-light mt-3 pt-5 ">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-12 text-center mt-3">
                            <h1 className="display-4 text-capitalize text-warning">skills</h1>
                            <p className="lead text-secondary">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem id
                                libero
                                optio.</p>

                        </div>
                    </div>
                    <div className="row text-center justify-content-center align-items-center">
                        <div className="col-lg-4 col-sm-10 max-auto mt-5"><i className={`fas ${data[0].icon} fa-6x text-warning mb-3`}></i>
                            <h1 className="text-secondary">{data[0].name}</h1>
                            <p className="text-muted">
                                {data[0].desc}
                            </p>
                        </div>



                    </div>
                </div>

            </section>


            <div className="d-flex justify-content-center p-1">
                <button className="btn btn-link font-weight-light">
                    <a href="/skill"><span ><button className="btn btn-primary px-3 " type="button">B a c k</button></span></a>
                </button>
            </div>



            {/* <!-- update_button -->
            <div className="bg-light">
                <div className="row">
                    <div className="col col-sm-4"></div>
                    <div className="col col-sm-2">
                        <div className="d-flex justify-content-center mt-1">
                            <button className="btn btn-primary  mr-5 px-4 mt-1 font-weight-light shadow-sm">
                                <a href="./update/skill.html" style={{textDecoration: "none"}}><span
                                    className="h5 text-light">Edit</span></a>
                            </button>
                        </div>
                    </div>
                    <div className="col col-sm-2">
                        <div className="d-flex justify-content-center mt-1">
                            <button className="btn btn-danger ml-5 px-2 mt-1 font-weight-light shadow-sm">
                                <a href="#" style={{textDecoration: "none"}}><span
                                    className="h5 text-light">Delete</span></a>
                            </button>
                        </div>
                    </div>
                    <div className="col col-sm-4"></div>

                </div>
                <div className="d-flex justify-content-center p-2">
                    <button className="btn btn-link font-weight-light">
                        <a href="/skill"><span className="h5">Back</span></a>
                    </button>
                </div>
            </div> */}

        </>
    )
}

export default skill_Details