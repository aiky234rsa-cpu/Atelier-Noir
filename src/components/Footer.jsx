function Footer() {
    return(
        <footer className="a-charcoal-bg py-3">
            <div className="container-fluid">
                <h2 className="a-ivory">ATELIER NOIR / Architecture & Design</h2>
                <div className="row g-4">
                    <div className="col-md-4">
                        <h5 className="a-ivory">Navigation</h5>
                        <ul>
                            <li><a href="/" className="a-link">Home</a></li>
                            <li><a href="/projects" className="a-link">Projects</a></li>
                            <li><a href="/about" className="a-link">About</a></li>
                            <li><a href="/contact" className="a-link">Contact</a></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <h5 className="a-ivory">Socials</h5>
                        <ul>
                            <li><a href="#" className="a-link"><i className="bi bi-instagram"></i> Instagram</a></li>
                            <li><a href="#" className="a-link"><i className="bi bi-linkedin"></i> Linkedin</a></li>
                            <li><a href="#" className="a-link"><i className="bi bi-facebook"></i> Facebook</a></li>
                            <li><a href="#" className="a-link"><i className="bi bi-twitter-x"></i> Twitter</a></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <h5 className="a-ivory">Contact</h5>
                        <ul>
                            <li className="a-stone"><i className="bi bi-envelope"></i> aiscuti@outlook.com</li>
                            <li className="a-stone"><i className="bi bi-telephone"></i> +1 23 45 67 89</li>
                            <li className="a-stone"><i className="bi bi-geo-alt"></i> City, Country</li>
                        </ul>
                    </div>
                </div>
                <hr className="my-1 a-ivory" />
                <div className="d-flex justify-content-between">
                    <p className="a-stone mb-0">Copyright © 2026 Atelier Noir.</p>
                    <p className="a-stone mb-0">Made by Shock Web</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer