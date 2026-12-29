import { useState, useMemo, useRef } from "react";
import { Modal } from "bootstrap";

import Navbar from "../components/Navbar.jsx";
import ModelViewer from "../components/ModelViewer.jsx";
import Counter from "../components/Counter.jsx";
import Footer from "../components/Footer.jsx";

import "./Projects.css";

const selections = [
    "All projects",
    "Residential",
    "Cultural",
    "Commercial"
];

const projects = [
    {
        type: "Residential",
        name: "Residence 1",
        image: "projects/res1.jpg",
        desc: "Residential - City - Country - 2025"
    },
    {
        type: "Residential",
        name: "Residence 2",
        image: "projects/res2.jpg",
        desc: "Residential - City - Country - 2025"
    },
    {
        type: "Residential",
        name: "Residence 3",
        image: "projects/res3.jpg",
        desc: "Residential - City - Country - 2025"
    },
    {
        type: "Residential",
        name: "Residence 4",
        image: "projects/res4.jpg",
        desc: "Residential - City - Country - 2025"
    },
    {
        type: "Residential",
        name: "Residence 5",
        image: "projects/res5.jpg",
        desc: "Residential - City - Country - 2025"
    },
    {
        type: "Residential",
        name: "Residence 6",
        image: "projects/res6.jpg",
        desc: "Residential - City - Country - 2025"
    },
    {
        type: "Residential",
        name: "Residence 7",
        image: "projects/res7.jpg",
        desc: "Residential - City - Country - 2025"
    },
    {
        type: "Residential",
        name: "Residence 8",
        image: "projects/res8.jpg",
        desc: "Residential - City - Country - 2025"
    },
    {
        type: "Cultural",
        name: "Cultural 1",
        image: "projects/cut1.jpg",
        desc: "Cultural - City - Country - 2025"
    },
    {
        type: "Cultural",
        name: "Cultural 2",
        image: "projects/cut2.jpg",
        desc: "Cultural - City - Country - 2025"
    },
    {
        type: "Cultural",
        name: "Cultural 3",
        image: "projects/cut3.jpg",
        desc: "Cultural - City - Country - 2025"
    },
    {
        type: "Cultural",
        name: "Cultural 4",
        image: "projects/cut4.jpg",
        desc: "Cultural - City - Country - 2025"
    },
    {
        type: "Cultural",
        name: "Cultural 5",
        image: "projects/cut5.jpg",
        desc: "Cultural - City - Country - 2025"
    },
    {
        type: "Cultural",
        name: "Cultural 6",
        image: "projects/cut6.jpg",
        desc: "Cultural - City - Country - 2025"
    },
    {
        type: "Cultural",
        name: "Cultural 7",
        image: "projects/cut7.jpg",
        desc: "Cultural - City - Country - 2025"
    },
    {
        type: "Cultural",
        name: "Cultural 8",
        image: "projects/cut8.jpg",
        desc: "Cultural - City - Country - 2025"
    },
    {
        type: "Commercial",
        name: "Commercial 1",
        image: "projects/cor1.jpg",
        desc: "Commercial - City - Country - 2025"
    },
    {
        type: "Commercial",
        name: "Commercial 2",
        image: "projects/cor2.jpg",
        desc: "Commercial - City - Country - 2025"
    },
    {
        type: "Commercial",
        name: "Commercial 3",
        image: "projects/cor3.jpg",
        desc: "Commercial - City - Country - 2025"
    },
    {
        type: "Commercial",
        name: "Commercial 4",
        image: "projects/cor4.jpg",
        desc: "Commercial - City - Country - 2025"
    },
    {
        type: "Commercial",
        name: "Commercial 5",
        image: "projects/cor5.jpg",
        desc: "Commercial - City - Country - 2025"
    },
    {
        type: "Commercial",
        name: "Commercial 6",
        image: "projects/cor6.jpg",
        desc: "Commercial - City - Country - 2025"
    },
    {
        type: "Commercial",
        name: "Commercial 7",
        image: "projects/cor7.jpg",
        desc: "Commercial - City - Country - 2025"
    },
    {
        type: "Commercial",
        name: "Commercial 8",
        image: "projects/cor8.jpg",
        desc: "Commercial - City - Country - 2025"
    }
]

function Projects() {
    document.title = "My Projects - Atelier Noir";

    const [selectedType, setSelectedType] = useState("All projects");
    const modalRef = useRef(null);
    const [selectedProject, setSelectedProject] = useState(null);

    function select(salt) {
        const currentSel = selections.find(selection => selection === selectedType);

        if (currentSel === salt) {
            return "slted";
        } else {
            return "slt";
        }
    }

    const filtered = useMemo(() => {
        if (selectedType === "All projects") {
            return projects;
        } else {
            const res = projects.filter(project => project.type === selectedType);
            return res;
        }
    }, [selectedType]);

    function openModal(project) {
        setSelectedProject(project);

        const modal = Modal.getOrCreateInstance(modalRef.current);
        modal.show();
    };

    return (
        <>
            <Navbar />
            <main>
                <section className="a-ivory-bg py-5">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="d-flex justify-content-between">
                                    <p className="a-concrete">PORTFOLIO / 2022-2026</p>
                                    <p className="a-concrete">PARIS, FRANCE</p>
                                </div>
                                <h1 className="my-4 a-charcoal">Selected <span className="a-concrete"><i>Works.</i></span></h1>
                                <p className="a-charcoal">A collection of spaces, structures and ideas shaped by context, materiality and the relationship between architecture and its surroundings.</p>
                                <hr className="a-concrete my-2" />
                                <p className="a-charcoal"><Counter target={29} />+ projects</p>
                            </div>
                            <div className="col-md-6">
                                <ModelViewer url="model2.glb" w="100%" h="100%" />
                            </div>
                        </div>
                    </div>
                </section>
                <section className="a-stone-bg py-5">
                    <div className="container">
                        <div className="text-center">
                            <h1 className="a-charcoal">Projects</h1>
                            <div className="d-flex flex-wrap justify-content-center gap-3">
                                <h5 className={select("All projects")} onClick={() => setSelectedType("All projects")}>All projects</h5>
                                <h5 className="a-graphite">-</h5>
                                <h5 className={select("Residential")} onClick={() => setSelectedType("Residential")}>Residential</h5>
                                <h5 className="a-graphite">-</h5>
                                <h5 className={select("Cultural")} onClick={() => setSelectedType("Cultural")}>Cultural</h5>
                                <h5 className="a-graphite">-</h5>
                                <h5 className={select("Commercial")} onClick={() => setSelectedType("Commercial")}>Commercial</h5>
                            </div>
                        </div>
                        <hr className="a-graphite mb-5" />
                        <div className="row g-3 g-lg-4">
                            {filtered.map((project, index) => (
                                <div className="col-lg-4 col-6" key={index} onClick={() => openModal(project)}>
                                    <div className="image-container">
                                        <img src={project.image} alt={project.name} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <section className="py-5 a-charcoal-bg">
                    <div className="container">
                        <h6 className="a-concrete">DESIGN PHILOSOHY</h6>
                        <h1 className="a-ivory my-4">"A building should belong to its environment, not simply occupy it."</h1>
                        <hr className="a-concrete" />
                        <div className="d-flex justify-content-between align-items-center">
                            <h5 className="a-concrete">Adrian Moreaux - Architect</h5>
                            <a href="#" className="a-link">EXPLORE MY APPROACH <i className="bi bi-arrow-right"></i></a>
                        </div>
                    </div>
                </section>
                <hr className="a-ivory my-0" />
            </main>
            <div className="modal fade" tabIndex="-1" ref={modalRef}>
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content custom-modal">
                        {selectedProject && (
                            <>
                                <img src={selectedProject.image} alt={selectedProject.name} className="w-100" />
                                <div className="p-3">
                                    <h3 className="a-ivory mb-0">{selectedProject.name}</h3>
                                    <p className="a-stone mb-0">{selectedProject.desc}</p>
                                    <button type="button" className="a-btn mt-1" data-bs-dismiss="modal">Close</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Projects