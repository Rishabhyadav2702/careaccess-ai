
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>CareAccess AI</h2>
          <p>Healthcare Within Reach</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#facilities">Facilities</a>
          <a href="#accessibility">Accessibility</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} CareAccess AI.
          Built to improve healthcare accessibility.
        </p>
      </div>
    </footer>
  );
}

export default Footer;