import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

import "./Contact.css";

import arc from "../assets/vis/arc-bg.jfif";

function Contact() {
    document.title = "Contact - Atelier Noir";

    return (
        <>
            <Navbar />
            <main>
                <img src={arc} alt="arc" className="w-100" />
                <section className="py-5 a-ivory-bg">
                    <div className="container">
                        <h6 className="a-concrete">GET IN TOUCH</h6>
                        <h1 className="my-3 a-charcoal">Let's create something <span className="a-concrete"><i>meaningful.</i></span></h1>
                        <p className="a-charcoal">Hava a project in mind? Whether you're planning a private residence, a commercial space or a new architectural concept, I'd be happy to hear from you.</p>
                        <div className="d-flex justify-content-between">
                            <h6 className="a-concrete">NEW PROJECTS & COLLABORATIONS</h6>
                            <h6 className="a-concrete">CITY, COUNTRY</h6>
                        </div>
                    </div>
                </section>
                <section className="py-5 a-graphite-bg">
                    <div className="container">
                        <h1 className="a-ivory">Tell me about your project.</h1>
                        <p className="a-stone mb-5">Fill in the details below and I'll get back to you.</p>
                        <form>
                            <label htmlFor="name" className="a-ivory">Full name *</label>
                            <input type="text" id="name" name="name" required placeholder="Your name" />
                            <label htmlFor="email" className="a-ivory">Email address *</label>
                            <input type="email" id="email" name="email" required placeholder="your@email.com" />
                            <label htmlFor="project" className="a-ivory">Project type *</label>
                            <select name="project" id="project" required>
                                <option value="" selected disabled>Select a project type</option>
                                <option value="residential_architecture" className="a-charcoal">Residential Architecture</option>
                                <option value="commercial_architecture" className="a-charcoal">Commercial Architecture</option>
                                <option value="interior_design" className="a-charcoal">Interior Design</option>
                                <option value="cultural_architecture" className="a-charcoal">Cultural / Public Architecture</option>
                                <option value="renovation" className="a-charcoal">Renovation</option>
                                <option value="other" className="a-charcoal">Other</option>
                            </select>
                            <label htmlFor="budget" className="a-ivory">Estimated budget *</label>
                            <select name="budget" id="budget" required>
                                <option value="" selected disabled>Select your budget</option>
                                <option value="-50k" className="a-charcoal">Under $50,000</option>
                                <option value="-150k" className="a-charcoal">$50,000-$150,000</option>
                                <option value="-300k" className="a-charcoal">$150,000-$300,000</option>
                                <option value="-500k" className="a-charcoal">$300,000-$500,000</option>
                                <option value="+500k" className="a-charcoal">$500,000+</option>
                                <option value="undef" className="a-charcoal">Not yet defined</option>
                            </select>
                            <label htmlFor="location" className="a-ivory">Project location</label>
                            <input type="text" id="location" name="location" placeholder="City, Country" />
                            <label htmlFor="desc" className="a-ivory">Tell me about your project *</label>
                            <textarea name="desc" id="desc" required placeholder="Describe your ideas, requirements and expectations" style={{ height: "130px" }}></textarea>
                            <button type="submit" className="a-btn w-100">SEND INQUIRY <i className="bi bi-arrow-right"></i></button>
                        </form>
                    </div>
                </section>
                <section className="a-ivory-bg py-5">
                    <div className="container">
                        <h6 className="a-concrete">CONTACT DETAILS</h6>
                        <h1 className="my-3 a-charcoal">Let's start a conversation.</h1>
                        <div>
                            <hr className="my-3 a-charcoal" />
                            <h5 className="a-concrete">EMAIL</h5>
                            <h3 className="a-charcoal">aiscuti@outlook.com</h3>
                            <p className="a-graphite">For general inquiries and new projects.</p>
                        </div>
                        <div>
                            <hr className="my-3 a-charcoal" />
                            <h5 className="a-concrete">PHONE</h5>
                            <h3 className="a-charcoal">+33 1 23 45 67 89</h3>
                            <p className="a-graphite">Monday - Friday, 09:00-18:00 CET.</p>
                        </div>
                        <div>
                            <hr className="my-3 a-charcoal" />
                            <h5 className="a-concrete">STUDIO</h5>
                            <h3 className="a-charcoal">City, Country</h3>
                            <p className="a-graphite">Available for projects across Europe and internationally.</p>
                        </div>
                        <hr className="my-3 a-charcoal" />
                    </div>
                </section>
            </main>
            <Footer/>
        </>
    );
}

export default Contact