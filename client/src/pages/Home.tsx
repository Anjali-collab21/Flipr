import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAppContext } from "@/context/AppContext";

export default function Home() {
  const { projects, clients, addMessage, addSubscriber } = useAppContext();

  const [contactForm, setContactForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: ""
  });
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.fullName || !contactForm.email) {
      alert("Please fill in all required fields");
      return;
    }
    addMessage(contactForm);
    alert("Message sent successfully!");
    setContactForm({ fullName: "", email: "", mobile: "", city: "" });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    addSubscriber(newsletterEmail);
    alert("You have been added to our newsletter.");
    setNewsletterEmail("");
  };

  return (
    <div className="page-wrapper">
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Building Dreams into Reality</h1>
          <p>
            We are a full-stack development agency committed to delivering excellence in every project.
          </p>
          <a href="#contact" className="btn btn-primary" style={{ backgroundColor: 'white', color: '#2563eb' }}>
            Get in Touch
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="p-20" style={{ backgroundColor: '#f9fafb' }}>
        <div className="container">
          <div className="section-title">
            <h2>Our Projects</h2>
            <p>Check out some of our recent work</p>
          </div>
          <div className="grid grid-3">
            {projects.map((project) => (
              <div key={project.id} className="card">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="card-img"
                />
                <div className="card-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <button className="btn btn-primary" style={{ marginTop: '10px', width: '100%', opacity: 0.7, cursor: 'not-allowed' }}>Read More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Happy Clients Section */}
      <section id="clients" className="p-20">
        <div className="container">
          <div className="section-title">
            <h2>Happy Clients</h2>
            <p>What our partners say about us</p>
          </div>
          <div className="grid grid-3">
            {clients.map((client) => (
              <div key={client.id} className="client-card">
                <img 
                  src={client.image} 
                  alt={client.name} 
                  className="client-img"
                />
                <p style={{ fontStyle: 'italic', marginBottom: '15px' }}>"{client.description}"</p>
                <h4 style={{ fontWeight: 'bold', margin: '0 0 5px' }}>{client.name}</h4>
                <p style={{ color: '#2563eb', margin: 0 }}>{client.designation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="p-20" style={{ backgroundColor: '#f9fafb' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="card">
            <div className="card-content">
              <div className="text-center mb-20">
                <h2>Contact Us</h2>
                <p>We'd love to hear from you. Send us a message!</p>
              </div>
              <form onSubmit={handleContactSubmit}>
                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input 
                      className="input-field"
                      placeholder="John Doe" 
                      value={contactForm.fullName}
                      onChange={(e) => setContactForm({...contactForm, fullName: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      className="input-field"
                      placeholder="john@example.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label">Mobile Number</label>
                    <input 
                      className="input-field"
                      placeholder="+1 234 567 890"
                      value={contactForm.mobile}
                      onChange={(e) => setContactForm({...contactForm, mobile: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input 
                      className="input-field"
                      placeholder="New York"
                      value={contactForm.city}
                      onChange={(e) => setContactForm({...contactForm, city: e.target.value})}
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '20px' }}>Submit Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="p-20" style={{ backgroundColor: '#2563eb', color: 'white', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <h2 style={{ marginBottom: '10px' }}>Subscribe to our Newsletter</h2>
          <p style={{ marginBottom: '30px', opacity: 0.9 }}>Stay updated with our latest news and offers.</p>
          <form onSubmit={handleNewsletterSubmit} style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="input-field"
              style={{ border: 'none' }}
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn" style={{ color: '#2563eb', whiteSpace: 'nowrap' }}>Subscribe</button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
