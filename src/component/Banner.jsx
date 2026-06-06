import pro from "../assets/pro.jpeg";
function Banner() {
    return (
        <>
            <section  id="home" className="bg-primary text-white py-5">
                <div className="container">
                    <div className="row align-items-center">

                       
                        <div className="col-md-3 text-center mb-4 mb-md-0">
                            <img src={pro} className="rounded-circle mb-1 shadow" width="160" alt="Profile"/>
                        </div>

                        
                        <div className="col-md-9">
                            <p className="mb-1">Hello, my name is</p>

                            <h1 className="fw-bold">INDRA BANUMATHI</h1>

                            <p className="mt-3">
                                I’m a full-stack developer skilled in building responsive and
                                user-friendly web applications using HTML, CSS, Bootstrap,
                                React and Flask.
                            </p>

                            <a href="#contact" className="btn btn-light mt-2">
                                Hire Me
                            </a>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}
export default Banner