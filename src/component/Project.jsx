import ecommerce from "../assets/ecommerce.jpg";
import transport from "../assets/transport.jpg";
import zenvia from "../assets/zenvia.jpg";
function Project() {
    return (
        <>
            < section  id="project" className="py-5 bg-light" id="projects">
                <div className="container">


                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Projects</h2>
                        <p className="text-muted">Some of the projects I have worked on</p>
                    </div>

                    <div className="row g-4">


                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <img src={ecommerce} className="card-img-top" alt="E-commerce Project" />
                                <div className="card-body">
                                    <h5 className="card-title fw-bold">E-commerce Website</h5>
                                    <p className="card-text">
                                        A full-featured e-commerce website with user authentication,
                                        product management, cart, and order system.
                                    </p>

                                    <p className="text-muted small">
                                        <strong>Tech:</strong> HTML, CSS, JavaScript, Flask, MySQL
                                    </p>
                                </div>
                                {/* <div className="card-footer bg-white border-0">
                                    <a href="#" className="btn btn-primary btn-sm me-2">Live Demo</a>
                                    <a href="#" className="btn btn-outline-primary btn-sm">GitHub</a>
                                </div> */}
                            </div>
                        </div>


                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <img src={transport} className="card-img-top" alt="College Transport Project" />
                                <div className="card-body">
                                    <h5 className="card-title fw-bold">College Transport Website</h5>
                                    <p className="card-text">
                                        A web application to manage college transport routes, buses,
                                        timings, and student information.
                                    </p>

                                    <p className="text-muted small">
                                        <strong>Tech:</strong> HTML, CSS, JavaScript, Flask, MySQL
                                    </p>
                                </div>
                                {/* <div className="card-footer bg-white border-0">
                                    <a href="#" className="btn btn-primary btn-sm me-2">Live Demo</a>
                                    <a href="#" className="btn btn-outline-primary btn-sm">GitHub</a>
                                </div> */}
                            </div>
                        </div>


                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <img src={zenvia} className="card-img-top" alt="Zenvia Project" />
                                <div className="card-body">
                                    <h5 className="card-title fw-bold">Zenvia – AI-Powered Learning Platform for Autistic Children</h5>
                                    <p className="card-text">
                                       Developed an AI-based platform that detects the mood of autistic children and recommends personalized games and life-skill activities to improve engagement, learning, and emotional well-being.
                                    </p>

                                    <p className="text-muted small">
                                        <strong>Tech:</strong> Reactjs, Python, Flask, AI/ML, MySQL.
                                    </p>
                                </div>
                                {/* <div className="card-footer bg-white border-0">
                                    <a href="#" className="btn btn-primary btn-sm me-2">Live Demo</a>
                                    <a href="#" className="btn btn-outline-primary btn-sm">GitHub</a>
                                </div> */}
                            </div>
                        </div>

                    </div>

                </div>
            </section>

        </>
    )
}
export default Project