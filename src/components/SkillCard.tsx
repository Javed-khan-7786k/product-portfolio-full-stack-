function Skillcomp({ data }) {
    return <>
        <div className="col-lg-4 col-sm-10 max-auto mb-5"><i className={`fas ${data.icon} fa-6x text-warning mb-3`}></i>
            <h1 className="text-secondary">{data.name}</h1>
            <p className="text-muted my-4">
                {data.desc}
            </p>
            <a href={`/skill/${data.id}`} className="btn btn-outline-warning">Learn More</a>
        </div>
    </>
}
export default Skillcomp;