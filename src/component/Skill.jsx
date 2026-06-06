import images from "../assets/images.png";
import css from "../assets/css.png";
import javascript from "../assets/javascript.png";
import bootstrap from "../assets/bootstrap.png";
import react from "../assets/react.png";
import flask from "../assets/flask.png";




function Skill() {
    return (
        <>
            <section id="skills" className="py-5 bg-light">
                <div className="container">


                    <div className="text-center mb-5">
                        <h2 className="fw-bold">My Skills</h2>
                        <p className="text-muted">Technologies I work with</p>
                    </div>


                    <div className="row g-4 justify-content-center">


                        <div className="col-md-2 col-sm-4 col-6">
                            <div className="card text-center h-100">
                                <div className="card-body">
                                    <img src={images}
                                        className="img-fluid mb-2" width="60" alt="HTML" />
                                    <h6 className="fw-bold">HTML</h6>
                                </div>
                            </div>
                        </div>


                        <div className="col-md-2 col-sm-4 col-6">
                            <div className="card text-center h-100">
                                <div className="card-body">
                                    <img src={css}
                                        className="img-fluid mb-2" width="60" alt="CSS" />
                                    <h6 className="fw-bold">CSS</h6>
                                </div>
                            </div>
                        </div>


                        <div className="col-md-2 col-sm-4 col-6">
                            <div className="card text-center h-100">
                                <div className="card-body">
                                    <img src={javascript}
                                        className="img-fluid mb-2" width="60" alt="JavaScript" />
                                    <h6 className="fw-bold">JavaScript</h6>
                                </div>
                            </div>
                        </div>


                        <div className="col-md-2 col-sm-4 col-6">
                            <div className="card text-center h-100">
                                <div className="card-body">
                                    <img src={bootstrap}
                                        className="img-fluid mb-2" width="60" alt="Bootstrap" />
                                    <h6 className="fw-bold">Bootstrap</h6>
                                </div>
                            </div>
                        </div>


                        <div className="col-md-2 col-sm-4 col-6">
                            <div className="card text-center h-100">
                                <div className="card-body">
                                    <img src={react}
                                        className="img-fluid mb-2" width="60" alt="React" />
                                    <h6 className="fw-bold">React</h6>
                                </div>
                            </div>
                        </div>


                        <div className="col-md-2 col-sm-4 col-6">
                            <div className="card text-center h-100">
                                <div className="card-body">
                                    <img src={flask}
                                        className="img-fluid mb-2" width="60" alt="Flask" />
                                    <h6 className="fw-bold">Flask</h6>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

        </>
    )
} 
export default Skill