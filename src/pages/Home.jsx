import Navbar from "../components/Navbar.jsx";
import ModelViewer from "../components/ModelViewer.jsx";
import InfoSlider from "../components/InfoSlider.jsx";
import Counter from "../components/Counter.jsx";
import Footer from "../components/Footer.jsx";

import residence1 from "../assets/vis/residence1.jfif";
import residence2 from "../assets/vis/residence2.jpg";
import residence3 from "../assets/vis/residence3.jpg";

const displays = [
    {
        image: residence1,
        title: "The Solace Residence",
        desc: "Residential Architecture · Paris, France",
        year: "2026"
    },
    {
        image: residence2,
        title: "Atelier Museum",
        desc: "Cultural Architecture · Lyon",
        year: "2025"
    },
    {
        image: residence3,
        title: "The Oak House",
        desc: "Residential Architecture · Bordeaux",
        year: "2024"
    }
]

function Home() {
    document.title = "Atelier Noir";

    return (
        <>
            <Navbar />
            <main>
                <section className="a-ivory-bg py-5">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="d-flex justify-content-between">
                                    <h6 className="a-concrete">INDEPENDENT ARCHITECT</h6>
                                    <h6 className="a-concrete">PARIS · FRANCE</h6>
                                </div>
                                <h1 className="a-charcoal my-4">Designing spaces. <span className="a-concrete"><i>Defining experiences</i>.</span></h1>
                                <p className="a-charcoal">I create architecture that connects people with their surroundings through thoughtful design, natural materials and timeless forms.</p>
                                <a href="/projects"><button className="a-btn">EXPLORE PROJECTS <i className="bi bi-arrow-up-right"></i></button></a>
                            </div>
                            <div className="col-md-6">
                                <ModelViewer url="model1.glb" w="100%" h="100%" />
                            </div>
                        </div>
                    </div>
                </section>
                <section className="a-stone-bg py-5">
                    <div className="container">
                        <div className="d-flex justify-content-between">
                            <h6 className="a-graphite">SELECTED WORKS</h6>
                            <p className="a-graphite">2022 - 2026</p>
                        </div>
                        <h1 className="my-4 a-charcoal">Selected Projects.</h1>
                        <InfoSlider displays={displays} />
                        <a href="/projects"><button className="a-btn mt-4">VIEW ALL PROJECTS <i className="bi bi-arrow-up-right"></i></button></a>
                    </div>
                </section>
                <section className="bg-1 py-5">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-md-6">
                                <h6 className="a-ivory mb-4">MY PHILOSOPHY</h6>
                                <h1 className="a-ivory">Architecture isn't just about buildings. <span className="a-stone"><i>It's about how we experience space.</i></span></h1>
                            </div>
                            <div className="col-md-6">
                                <div className="blur p-3 rounded-2">
                                    <p className="a-charcoal">Every project begins with an understanding of its environment, its people and its purpose. I believe in creating spaces that feel natural, functional and timeless. By combining simplicity, thoughtful proportions and carefully selected materials, I aim to create architecture that speaks without saying too much.</p>
                                    <a href="/about"><button className="a-btn">DISCOVER MY APPROACH <i className="bi bi-arrow-up-right"></i></button></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="a-charcoal-bg py-5">
                    <div className="container">
                        <h6 className="a-concrete">A FEW NUMBERS</h6>
                        <h1 className="my-5 a-stone">Years of ideas. <span className="a-concrete"><i>Spaces that last.</i></span></h1>
                        <div className="row g-3">
                            <div className="col-lg-3 col-6">
                                <h1 className="a-ivory"><Counter target={12} /> +</h1>
                                <p className="a-concrete">Years of experience</p>
                            </div>
                            <div className="col-lg-3 col-6">
                                <h1 className="a-ivory"><Counter target={29} /> +</h1>
                                <p className="a-concrete">Projects completed</p>
                            </div>
                            <div className="col-lg-3 col-6">
                                <h1 className="a-ivory"><Counter target={8} /> +</h1>
                                <p className="a-concrete">Awards received</p>
                            </div>
                            <div className="col-lg-3 col-6">
                                <h1 className="a-ivory"><Counter target={6} /> +</h1>
                                <p className="a-concrete">Countries reached</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="bg-2 py-5">
                    <div className="container">
                        <div className="blur text-center rounded-2 p-3 auto-w mx-auto">
                            <h1 className="a-graphite">Have a space in mind?</h1>
                            <p className="a-charcoal">Let's turn your ideas into something meaningful.</p>
                            <a href="/contact"><button className="a-btn">START A PROJECT <i className="bi bi-arrow-right"></i></button></a>
                        </div>
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    );
}

export default Home