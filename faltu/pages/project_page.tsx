function Proj_Page({data}){
return(
    <>
      <div className="container-fluid mt-4 pt-5">

    <div className="container-fluid">
      <div className="row justify-content-center align-items-center">
        <div className="col-lg-12 text-center">
          <h1 className="display-4 text-capitalize text-warning">{data.name}</h1>
        </div>
      </div>

      <div className="row text-center align-items-center">

        <div className="col-lg-12 col-sm-12 w-100">
          <img src={data.img} className="img-thumbnail" style={{width:"650px", height:"350px"}}/>
          <p className="text-muted pt-1">{data.desc}</p>
        </div>
      </div>
    </div>
  </div>
  </>
)
}
export default Proj_Page;