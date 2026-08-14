// import {Content, content2, desc,btn1,btn2  } from "../data/hero";
const height={
  height: "100vh"
}


// const Content="pure bootstrap";
// const content2="website";
// const desc="Lorem ipsum dolor sit amet consectetur adipisicing elit."
// const btn1="press here"
// const btn2="press here"

function Hero(data) {
  return (
    <>
      <section>
        <div className="container-fluid">
          <div className="row bg-info justify-content-center align-items-center" style={height}>
            <div className="col-sm-10 text-center">
              <h1 className="display-2 text-capitalize">
                <span className="text-warning">{data.Content}</span>
                <span className="text-white font-weight-bold"> {data.content2} </span>
              </h1>
              <h2 className=" font-weight-ligt font-italic text-light lead">
                {data.desc}
              </h2>
              <a href="#" className="btn btn-warning btn-lg px-4 mx-4">{data.btn1}</a>
              <a href="#" className="btn btn-danger btn-lg px-4 mx-4">{data.btn2}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default Hero;
