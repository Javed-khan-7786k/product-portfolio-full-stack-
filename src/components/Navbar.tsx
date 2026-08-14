const Text="transparent";
function Nav(search) {


  return (
    <>
      <header className="fixed-top">
        <nav className="navbar navbar-expand-md navbar-dark bg-dark">

          <a href="#" className="navbar-brand">
            <i className="fas fa-child text-warning fa-2x"></i>
          </a>

          <button type="button" className="navbar-toggler" data-toggle="collapse" data-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="nav">

            <ul className="navbar-nav ml-auto">
              <li className="nav-item"> <a className="nav-link text-light text-uppercase font-weight-bold px-3" href="/">Home</a></li>
              <li className="nav-item"> <a className="nav-link text-light text-uppercase font-weight-bold px-3" href="/skill">Skills</a>
              </li>

                <a className="nav-link text-light text-uppercase font-weight-bold px-3" style={{ backgroundColor: Text }} href="/Project">Projects</a>
              {/* <li className="nav-item dropdown"> */}
                {/* <a className="nav-link text-light text-uppercase font-weight-bold px-3 dropdown-toggle" style={{ backgroundColor: Text }} data-toggle="dropdown"
                  href="/project">Projects</a> */}
                {/* <div className="dropdown-menu bg-dark" style={{ backgroundColor: Text, color: Text }}>
                  <a className="dropdown-item text-light" href="/project/project-1">Project 1</a>
                  <a className="dropdown-item text-light" href="/project/projet-2">Project 2</a>
                  <a className="dropdown-item text-light" href="/project/project-3-page.html">Project 3</a>
                  <a className="dropdown-item text-light" href="/project/projet-4">Project 4</a>
                </div> */}
              {/* </li> */}

              <li className="nav-item"> <a className="nav-link text-light text-uppercase font-weight-bold px-3" href="/team">Team</a></li>
              <li className="nav-item"> <a className="nav-link text-light text-uppercase font-weight-bold px-3" href="/contact">Contact</a>
              </li>
            </ul>

            <form action="" className="form-inline ml-3">
              <div className="input-group">
                <input type="text" placeholder="Search" className="form-control" onChange={(e)=>search.Search(e)}/>
                <div className="input-group-append">
                  <button type="button" className="btn btn-warning">
                    <i className="fas fa-search text-dark"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </nav>
      </header>
    </>
  )
}
export default Nav;