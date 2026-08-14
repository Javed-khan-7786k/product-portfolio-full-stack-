import styled from "styled-components";

const Link = styled.a`
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }
`;

function Progress({data}) {

  return (
   <>
   <div className="col col-lg-6  text-secondary">
          <Link href="./pages/Html-progress.html" className="text-secondary" >
            <h2>{data.name}</h2>
            <div className="progress bg-secondary md-3">
              <div className={`progress-bar ${data.color}`} style={{width: data.progress}}>{data.progress}</div>
            </div>
          </Link>
        </div></>
  )
}
export default Progress;