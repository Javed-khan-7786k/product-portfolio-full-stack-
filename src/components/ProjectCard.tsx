function ProjectComp({data}){
    return<>
    <div className="col-lg-3 col-sm-10 max-auto mb-5">
          <a href={`projectData/${data.id}`} style={{textDecoration:"none"}}><img src={data.img}
            className="img-thumbnail" />
            <h2 className="text-warning">{data.name}</h2>
            <p className="text-muted">{data.desc}
            </p>
          </a>
        </div>
    </>
}
export default ProjectComp;
// function ProjectComp({data}){
//     return<>
//     <div className="col-lg-3 col-sm-10 max-auto mb-5">
//           <a href="./pages/project-2-page.html" style={{textDecoration:"none"}}><img src={data[1]}
//             className="img-thumbnail" />
//             <h2 className="text-warning">{data[0]}</h2>
//             <p className="text-muted">{data[2]}
//             </p>
//           </a>
//         </div>
//     </>
// }
// export default ProjectComp;