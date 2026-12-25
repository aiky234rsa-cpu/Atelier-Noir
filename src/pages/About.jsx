import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

import "./About.css";

import person from "../assets/vis/person.jpg";
import table from "../assets/vis/table.jfif";
import interior1 from "../assets/vis/interior1.jfif";
import col1 from "../assets/vis/col1.jfif";
import col2 from "../assets/vis/col2.jfif";
import col3 from "../assets/vis/col3.jfif";
import residence4 from "../assets/vis/residence4.jfif";

function About() {
    document.title = "About me - Atelirer Noir";

    return(
        <>
            <Navbar/>
            <main>
                <img src={person} alt="person" className="w-100" />
                <section className="a-ivory-bg py-5">
                    <div className="container">
                        <h6 className="a-graphite">ADRIAN MOREAUX / ARCHITECT</h6>
                        <h1 className="a-charcoal">An architect driven by the relationship between people, space and nature.</h1>
                        <p className="a-charcoal">I believe that architecture is more than the creation of buildings. It is the art of shaping experiences, creating connections and giving meaning to the spaces we inhabit.</p>
                        <div className="d-flex justify-content-between">
                            <h6 className="a-graphite">BASED IN CITY, COUNTRY</h6>
                            <h6 className="a-graphite">EST. 2020</h6>
                        </div>
                    </div>
                </section>
                <section className="a-stone-bg py-5">
                    <div className="container">
                        <div className="row g-1 align-items-center">
                            <div className="col-md-6">
                                <h6 className="a-graphite">MY STORY</h6>
                                <h1 className="a-charcoal my-3">A journey shaped by <span className="a-concrete"><i>curiosity</i>.</span></h1>
                                <p className="a-charcoal">Adrian Moreau is an independent architect based in Paris, France. His work explores the intersection of contemporary architecture, natural materials and human experience.</p>
                                <p className="a-charcoal">After studying architecture and developing his practice through various international collaborations, he founded his independent studio in 2014.</p>
                                <p className="a-charcoal">His approach is rooted in observation, experimentation and a constant desire to understand how spaces influence the way people live.</p>
                            </div>
                            <div className="col-md-6">
                                <img src={table} alt="table" className="w-100 rounded-5" />
                            </div>
                        </div>
                    </div>
                </section>
                <section className="a-charcoal-bg py-5">
                    <div className="container">
                        <h6 className="a-concrete">DESIGN PHILOSOPHY</h6>
                        <h1 className="a-ivory my-3">"Architecture should create a dialogue between the built environment and the natural world."</h1>
                        <img src={interior1} alt="interior" className="w-100 rounded-4" />
                        <p className="a-ivory mt-3">Every project is an opportunity to explore the relationship between light, space, material and context. I seek to create architecture that feels connected to its surroundings rather than imposed upon them.</p>
                        <h6 className="a-concrete">Adrien Moreaux - Architect</h6>
                    </div>
                </section>
                <section className="a-ivory-bg py-5">
                    <div className="container">
                        <h6 className="a-concrete">THE APPROACH</h6>
                        <h1 className="a-charcoal">What guides my work.</h1>
                        <p className="a-charcoal">Three fundamental ideas behind every architectural decisions.</p>
                        <div className="row g-3">
                            <div className="col-md-4">
                                <div className="img-container">
                                    <img src={col1} alt="col1" />
                                </div>
                                <h3 className="a-charcoal">01.</h3>
                                <h2 className="a-charcoal mt-4 mb-0">Simplicity</h2>
                                <p className="a-graphite">Creating meaningful spaces through thoughtful proportions, clean lines and functional design.</p>
                            </div>
                            <div className="col-md-4">
                                <div className="img-container">
                                    <img src={col2} alt="col2" />
                                </div>
                                <h3 className="a-charcoal">02.</h3>
                                <h2 className="a-charcoal mt-4 mb-0">Materiality</h2>
                                <p className="a-graphite">Celebrating natural materials, textures and the character they bring to a space.</p>
                            </div>
                            <div className="col-md-4">
                                <div className="img-container">
                                    <img src={col3} alt="col3" />
                                </div>
                                <h3 className="a-charcoal">03.</h3>
                                <h2 className="a-charcoal mt-4 mb-0">Harmony</h2>
                                <p className="a-graphite">Designing architecture that respects its environment and creates a connection with nature.</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="a-stone-bg py-5">
                    <div className="container">
                        <h6 className="a-graphite">PROFESSIONAL JOURNEY</h6>
                        <h1 className="a-charcoal my-3">Experience <span className="a-concrete">&</span> Recognition</h1>
                        <p className="a-graphite">A selection of milestones throughout my architectural journey.</p>
                        <h2 className="a-charcoal"><span className="a-concrete">1</span> 2025 - Independent Architecture Practice</h2>
                        <p className="ms-4 a-graphite">Leading residential, cultural and commercial architecture projects across Europe.</p>
                        <div className="text-center">
                            <h1 className="my-4 a-concrete"><i className="bi bi-arrow-down"></i></h1>
                        </div>
                        <h2 className="a-charcoal"><span className="a-concrete">2</span> 2022 - International Design Recognition</h2>
                        <p className="ms-4 a-graphite">Recognized for an innovative residential architecture concept and sustainable design approach.</p>
                        <div className="text-center">
                            <h1 className="my-4 a-concrete"><i className="bi bi-arrow-down"></i></h1>
                        </div>
                        <h2 className="a-charcoal"><span className="a-concrete">3</span> 2019 - Senior Architect</h2>
                        <p className="ms-4 a-graphite">Worked on large-scale architectural projects, developing experience in design coordination and project development.</p>
                        <div className="text-center">
                            <h1 className="my-4 a-concrete"><i className="bi bi-arrow-down"></i></h1>
                        </div>
                        <h2 className="a-charcoal"><span className="a-concrete">4</span> 2014 - Founded Independent Studio</h2>
                        <p className="ms-4 a-graphite">Established an independent architecture practice focused on contemporary and context-driven design.</p>
                        <div className="text-center">
                            <h1 className="my-4 a-concrete"><i className="bi bi-arrow-down"></i></h1>
                        </div>
                        <h2 className="a-charcoal"><span className="a-concrete">5</span> 2010 - Architecture Studies</h2>
                        <p className="ms-4 a-graphite">Began architectural education in Paris, developing a foundation in architectural theory, spatial design and technical drawing.</p>
                    </div>
                </section>
                <section className="py-5 a-ivory-bg">
                    <div className="container">
                        <div className="row g-4 align-items-center">
                            <div className="col-md-6">
                                <h6 className="a-concrete">LET'S WORK TOGETHER</h6>
                                <h1 className="a-charcoal my-3">Have an idea worth building?</h1>
                                <p className="a-graphite">Whether you're planning a new residence, a cultural space or a commercial project, I'd love to hear about it.</p>
                                <button className="a-btn w-100">GET IN TOUCH <i className="bi bi-arrow-right"></i></button>
                            </div>
                            <div className="col-md-6">
                                <img src={residence4} alt="r4" className="w-100 rounded-3" />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    );
}

export default About