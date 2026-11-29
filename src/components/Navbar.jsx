function Navbar({ onLoginClick, onHomeClick }) {
    return (
        <nav className="navbar">
            <div className="navbar-container">

                <div className="logo">
                    <span className="logo-icon">+</span>
                    <span className="logo-text">CareAccess AI</span>
                </div>

                <div className="nav-links">
                    <a
                        href="#home"
                        onClick={(event) => {
                            event.preventDefault();
                            onHomeClick();
                        }}
                    >
                        Home
                    </a>
                    <a href="#facilities">Facilities</a>
                    <a href="#accessibility">Accessibility</a>
                </div>

                <button className="login-button" onClick={onLoginClick}>
                    Login
                </button>

            </div>
        </nav>
    );
}

export default Navbar;