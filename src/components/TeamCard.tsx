// import  data  from "../data/projects.json"

function Teamcom({data}){
    return(
    <>
        <div className="col-lg-4">
          
                  <a className='textDecoration' href={`Team/${data.id}`} style={{ textDecoration: "none" }}>
                    <div className="card">
                      <img src={data.img} className="card-img-top" />
                      <div className="card-body">
                        <div>
                          <h3 className="text-muted">
                            {data.name}
                          </h3>
                        </div>
                        <div className="card-subtitle">
                          <p className="lead  text-secondery">{data.desc}</p>
                        </div>
                        <div className="text-right">
                          <a href="#"><i className="fab fa-facebook fa-2x  mx-2"></i></a>
                          <a href="#"><i className="fab fa-twitter fa-2x  mx-2"></i></a>
                          <a href="#"><i className="fab fa-youtube fa-2x text-danger  mx-2"></i></a>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
    </>
    )
}

export default Teamcom;
