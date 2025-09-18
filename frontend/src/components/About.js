
import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  
  return (
    
    <div>
      
    
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
      />
      <style>{`
      
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 0;
          line-height: 1.6;
          color: #333;
          background-color: #f4f4f4;
          scroll-behavior: smooth;
        }

        .navbar {
  background: linear-gradient(to right, #b2f7ef,rgb(107, 170, 207)); /* soft mint to teal */
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(53, 24, 24, 0.1);
  backdrop-filter: blur(6px);
  animation: fadeInDown 1s ease-in-out; /* fade-in animation */
}

/* Fade-down animation */
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  max-width: 1200px;
  margin: 0 auto;
  flex-wrap: wrap;
}

.logo {
  font-size: 28px;
  font-weight: 700;
  color: #004d40;
  text-decoration: none;
  display: flex;
  align-items: center;
  animation: pulse 3s infinite ease-in-out;
}

/* Logo Pulse Animation */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.03); }
}

.logo i {
  margin-right: 10px;
  font-size: 22px;
  color: #004d40;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 25px;
  margin: 0;
  padding: 0;
}

.nav-links a {
  font-size: 16px;
  text-decoration: none;
  color:rgb(9, 8, 9);
  transition: all 0.3s ease;
  font-weight: 500;
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background-color: rgb(1, 32, 28);
  transition: width 0.3s ease;
}

.nav-links a:hover::after,
.nav-links a.active::after {
  width: 100%;
}

.nav-links a:hover {
  color: rgb(30, 27, 29);
  text-shadow: 0 0 5px rgba(108, 179, 165, 0.7); /* subtle glow */
}


.donate-btn:active::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  animation: ripple 0.6s ease-out;
}

.donate-btn:active {
  background: linear-gradient(135deg, #e6496d, #e9643d); /* darker shade */
  box-shadow: inset 0 4px 10px rgba(0, 0, 0, 0.2); /* pressed inner shadow */
  transform: scale(0.99); /* slight shrink */
}
.donate-btn {
  background: linear-gradient(135deg, #ff6f91,rgb(181, 71, 31)); /* soft coral to peach */
  padding: 12px 22px;
  border-radius: 30px;
  font-size: 16px;
  font-weight: 600;
  color: white;
  border: none;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(82, 11, 27, 0.4);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}
  .donate-btn:active {
  background: linear-gradient(135deg, #e6496d,rgb(161, 99, 80)); /* darker shade */
  box-shadow: inset 0 4px 10px rgba(0, 0, 0, 0.2); /* pressed inner shadow */
  transform: scale(0.97); /* slight shrink */
}

/* Mobile Menu */
.menu-toggle {
  display: none;
  font-size: 24px;
  color: rgba(0, 39, 4, 0.67);
  cursor: pointer;
  transition: transform 0.3s ease;
}

.menu-toggle:hover {
  transform: rotate(90deg);
}

/* Responsive */
@media (max-width: 768px) {
  .nav-links,
  .search-bar,
  .user-profile {
    display: none;
  }

  .menu-toggle {
    display: block;
  }

  .navbar-container {
    flex-wrap: wrap;
  }

  .nav-links.mobile-menu {
    display: flex;
    flex-direction: column;
    width: 100%;
    background: linear-gradient(135deg, #a8e0da, rgb(36, 124, 151));
    position: absolute;
    top: 50px;
    left: 0;
    padding: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    animation: slideDown 0.4s ease forwards;
  }

  .nav-links.mobile-menu li {
    margin: 8px 0;
  }
}

/* Slide Down Animation for mobile menu */
@keyframes slideDown {
  from {
    transform: translateY(-10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}




        /* Section as Cards */
        section {
          padding: 40px;
          max-width: 1000px;
          margin: 40px auto;
          background: white;
          border-radius: 15px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        section:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }

        /* Section Titles */
        section h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #ff5252;
          font-size: 24px;
        }


        /* Smooth Scrolling */
        html {
          scroll-behavior: smooth;
        }

        .values-container {
          text-align: center;
          margin-bottom: 20px;
        }

        /* Values Flexbox */
        .values {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 40px;
        }

        /* Individual Value Box */
        .value {
          text-align: center;
          max-width: 220px;
          background: #fff;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 2px solid #f0f0f0;
        }

        /* Hover Effect */
        .value:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
          border-color: #ff5252;
        }

        /* Title Styling */
        .value h3 {
          font-size: 18px;
          color: #333;
          margin-bottom: 10px;
          transition: color 0.3s ease;
        }

        /* Paragraph Styling */
        .value p {
          font-size: 14px;
          color: #666;
          transition: color 0.3s ease;
        }

        /* Change Text Color on Hover */
        .value:hover h3 {
          color: #ff5252;
        }

        .value:hover p {
          color: #333;
        }

        /* Team Section */
        #team-section {
          scroll-margin-top: 80px;
        }

        .team-container {
      
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .team-card {
          background-color: #fff;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          padding: 20px;
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          width: 250px;
        }

        .team-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }

        /* Team Member Image */
        .team-card img {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 15px;
        }

        /* Name & Role */
        .team-name {
          font-size: 18px;
          font-weight: bold;
          margin: 5px 0;
        }

        .team-role {
          font-size: 14px;
          color: #555;
        }

        /* Footer */
        footer {
          background-color: #117c84;
          color: white;
          padding: 10px 0;
        }

        .footer-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
        }

        .footer-section h3 {
          margin-bottom: 15px;
          color: #060708;
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
        }

        .footer-section ul li {
          margin-bottom: 10px;
        }

        .footer-section a {
          color: #ccc;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-section a:hover {
          color: white;
        }

        /* Contact Info */
        .contact-info p {
          margin-bottom: 10px;
        }

        .contact-info i {
          margin-right: 10px;
          color: #0c0d0e;
        }

        /* Social Icons */
        .social-icons a {
          color: white;
          font-size: 1.5em;
          margin-right: 15px;
          transition: color 0.3s ease;
        }

        .social-icons a:hover {
          color: #0b0c0c;
        }

        /* Newsletter Form */
        .newsletter-form {
          margin-top: 5px;
          display: flex;
        }

        .newsletter-form input {
          padding: 10px;
          border: 1px solid #555;
          border-radius: 5px 0 0 5px;
          background-color: #333;
          color: white;
          flex-grow: 1;
        }

        .newsletter-form button {
          background-color: #0d0e0f;
          color: white;
          padding: 10px 15px;
          border: none;
          border-radius: 0 5px 5px 0;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .newsletter-form button:hover {
          background-color: #0056b3;
        }

        /* Legal */
        .legal {
          text-align: right;
          padding-top: 5px;
          border-top: 3px solid #333;
        }

        .legal a {
          margin: 10px 20px;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          nav a {
            margin: 10px;
            display: block;
          }  

          .footer-container {
    
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      
      <nav className="navbar">
          <div className="navbar-container">
                <Link to="/" className="logo">
                  <i className="fas fa-hand-holding-heart"></i> FundHorizon
                </Link>
                <ul className="nav-links">
                  <li><Link to="/"><b>Home</b></Link></li>
                  
                  <li><Link to="/blogs"><b>Blogs/News</b></Link></li>
                  <li><Link to="/volunteer"><b>Volunteer with Us</b></Link></li>
                  <li><Link to="/about"><b>About Us</b></Link></li>
                </ul>
                <ul className="nav-links">
                  <li><Link to="/donate" className="donate-btn"><b>Donate Monthly</b></Link></li>
                </ul>
          </div>
      </nav>

      <section id="about" className="about-give">
        <h2>About Give</h2>
        <p>Welcome to Give, a platform dedicated to making charitable giving simple, transparent, and impactful. We connect donors with causes they care about, ensuring that every contribution makes a real difference. Our mission is to empower individuals and organizations to create positive change in the world.</p>
      </section>

      <section id="values-container" className="values-container">
        <h2 className="values-heading">Our Values</h2>
        <div className="values">
          <div className="value">
            <h3>Transparency</h3>
            <p>We ensure clear and open communication about how donations are used.</p>
          </div>
          <div className="value">
            <h3>Impact</h3>
            <p>We focus on delivering measurable and meaningful results.</p>
          </div>
          <div className="value">
            <h3>Community</h3>
            <p>We foster a supportive and collaborative environment for donors and beneficiaries.</p>
          </div>
          <div className="value">
            <h3>Integrity</h3>
            <p>We uphold the highest ethical standards in all our operations.</p>
          </div>
        </div>
      </section>

      <section id="team-section">
        <h2 className="section-title">Our Team</h2>
        <div className="team-container">
          <div className="team-card">
            <img src="harshitha2.jpg" alt="HARSHITHA" />
            <h3 className="team-name">Ankit Yadav</h3>
            <p className="team-role">Developer</p>
          </div>
          <div className="team-card">
            <img src="durga.jpg" alt="DURGA" />
            <h3 className="team-name">Pukhraj Yadav</h3>
            <p className="team-role">Frontend Developer</p>
          </div>
          <div className="team-card">
            <img src="vardan.jpg" alt="VARDHAN" />
            <h3 className="team-name">Vishal Patidar</h3>
            <p className="team-role">Backend Developer</p>
          </div>
        </div>
      </section>

      <section id="legal" className="legal-financial">
        <h2>Legal & Financial Information</h2>
        <ul>
          <li><strong>Legal Status:</strong> Registered Nonprofit Organization</li>
          <li><strong>Financial Reports:</strong> Available upon request</li>
          <li><strong>Privacy Policy:</strong> View our privacy policy <a href="#">here</a>.</li>
          <li><strong>Terms of Service:</strong> View our terms of service <a href="#">here</a>.</li>
        </ul>
      </section>

      <footer>
        <div className="footer-container">
          <div className="footer-section branding">
            <h2>FundHorizon</h2>
                        <p>Empowering change through generosity. Join us in making a difference!</p>
          </div>

          <div className="footer-section quick-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/campaigns">Campaigns</a></li>
              <li><a href="/how-it-works">How It Works</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/faqs">FAQs</a></li>
            </ul>
          </div>

          <div className="footer-section support">
            <h3>Support & Resources</h3>
            <ul>
              <li><a href="/start-fundraiser">Start a Fundraiser</a></li>
              <li><a href="/corporate-giving">Corporate Giving</a></li>
              <li><a href="/volunteer">Volunteer with Us</a></li>
              <li><a href="/success-stories">Success Stories</a></li>
              <li><a href="/blogs">Blog / News</a></li>
            </ul>
          </div>

          <div className="footer-section contact-info">
            <h3>Contact Information</h3>
            <p><i className="fas fa-map-marker-alt"></i> kluniversity, Vijayawada, India</p>
            <p><i className="fas fa-envelope"></i> 2300031561@kluniversity.in</p>
            <p><i className="fas fa-phone"></i> +91 8919165775</p>
          </div>

          <div className="footer-section social-newsletter">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
            <h3>Newsletter Subscription</h3>
            <p>Stay updated on our latest campaigns and success stories!</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email..." />
              <button>Subscribe</button>
            </div>
          </div>

          <div className="footer-section legal" style={{ textAlign: 'center', width: '550%' }}>
            <p>
              <a href="/terms">Terms & Conditions</a> | 
              <a href="/privacy">Privacy Policy</a> | 
              <a href="/refund">Refund Policy</a>
            </p>
            <p>© 2025 Donation Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About