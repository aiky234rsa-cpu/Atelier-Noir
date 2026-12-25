import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg sticky-top">
            <div className="container px-3 px-lg-5">
                <a href="/" className="navbar-brand logo">ATELIER NOIR</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <i className="bi bi-list a-charcoal"></i>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
                    <ul className="navbar-nav">
                        <li className="nav-item"><a className="nav-link a-n-link" href="/">Home</a></li>
                        <li className="nav-item"><a className="nav-link a-n-link" href="/projects">Projects</a></li>
                        <li className="nav-item"><a className="nav-link a-n-link" href="/about">About</a></li>
                        <li className="nav-item"><a className="nav-link a-n-link" href="/contact">Contact</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar