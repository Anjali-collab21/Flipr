export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid grid-3">
          <div>
            <h3>StudentProject</h3>
            <p>
              Building the future, one project at a time. We specialize in delivering high-quality solutions for modern businesses.
            </p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#clients">Clients</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3>Contact Info</h3>
            <ul>
              <li>123 Innovation Drive</li>
              <li>Tech City, TC 90210</li>
              <li>contact@studentproject.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-20" style={{ borderTop: '1px solid #333', paddingTop: '20px' }}>
          <p>&copy; {new Date().getFullYear()} StudentProject. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
