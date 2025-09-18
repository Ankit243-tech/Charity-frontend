
import React from 'react';
import { Link } from 'react-router-dom';

const DonateMonthly = () => {
  const campaigns = [
    { title: 'No Child Orphaned', image: 'child.jpg', raised: '₹24,82,284', left: '₹25L' },
    { title: 'Feed the Hungry', image: 'feed.jpg', raised: '₹10,01,232', left: '₹9L' },
    { title: 'Protect Abandoned Elders', image: 'old.png', raised: '₹10,01,232', left: '₹9L' },
    { title: 'Bright Futures for Kids', image: 'studen.jpeg', raised: '₹24,82,284', left: '₹25L' },
    { title: 'Every Girl in School', image: 'girl1.jpg', raised: '₹10,01,232', left: '₹9L' },
    { title: 'Books for Dreams', image: 'books.jpg', raised: '₹10,01,232', left: '₹9L' },
    { title: 'Animal Rescue and Care', image: 'dogs.jpg', raised: '₹12,80,000', left: '₹15L' },
    { title: 'Disaster Relief Fund', image: 'dis.jpg', raised: '₹22,00,000', left: '₹30L' },
    { title: 'Mental Health Support', image: 'mental.jpg', raised: '₹16,30,000', left: '₹20L' },
    { title: 'Medical Aid for Children', image: 'check.jpg', raised: '₹18,20,000', left: '₹25L' },
    { title: 'Shelter for the Homeless', image: 'shel.jpeg', raised: '₹12,50,000', left: '₹20L' },
    { title: 'Clean Water Initiative', image: 'water.jpeg', raised: '₹14,00,000', left: '₹18L' },
    { title: 'Help Flood Victims', image: 'victim.jpeg', raised: '₹20,00,000', left: '₹25L' },
    { title: 'Orphan Care Center', image: 'orpa.jpg', raised: '₹18,00,000', left: '₹22L' },
    { title: 'Fund Rural Education', image: 'educ.jpeg', raised: '₹5,00,000', left: '₹8L' },
  ];

  const handleDonateClick = () => {
    if (window.confirm('You need to sign in before donating. Login?')) {
      window.location.href = '/signin';
    }
  };

  return (
    <div>
        <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
      />
      <style>{`
      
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

        .campaign-grid {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 30px;
          margin-top: 30px;
        }

        .campaign {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          width: 300px;
          padding: 20px;
          transition: transform 0.3s ease;
        }

        .campaign:hover {
          transform: translateY(-5px);
        }

        .campaign img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 10px;
        }

        .campaign h3 {
          font-size: 1.2rem;
          font-weight: bold;
          margin: 15px 0;
        }

        .campaign p {
          font-size: 0.9rem;
          color: #333;
          margin-bottom: 15px;
        }

        .campaign button {
          background: #ff5252;
          color: #fff;
          padding: 10px 15px;
          border-radius: 20px;
          font-size: 0.9rem;
          text-decoration: none;
          transition: background 0.3s ease;
          display: inline-block;
        }

        .campaign button:hover {
          background: #d84343;
        }

        footer {
          background-color: #239b93;
          color: rgb(6, 5, 5);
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

        .footer-section {
          margin-bottom: 10px;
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
          color: #131010;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-section a:hover {
          color: rgb(69, 63, 63);
        }

        .contact-info p {
          margin-bottom: 10px;
        }

        .contact-info i {
          margin-right: 10px;
          color: #0c0d0e;
        }

        .social-icons a {
          color: rgb(18, 17, 17);
          font-size: 1.5em;
          margin-right: 15px;
          transition: color 0.3s ease;
        }

        .social-icons a:hover {
          color: #0b0c0c;
        }

        .newsletter-form {
          margin-top: 5px;
          display: flex;
        }

        .newsletter-form input {
          padding: 10px;
          border: 1px solid #555;
          border-radius: 5px 0 0 5px;
          background-color: #333;
          color: rgb(224, 203, 203);
          flex-grow: 1;
        }

        .newsletter-form button {
          background-color: #0d0e0f;
          color: rgb(255, 255, 255);
          padding: 10px 15px;
          border: none;
          border-radius: 0 5px 5px 0;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .newsletter-form button:hover {
          background-color: #345375;
        }

        .legal {
          text-align: right;
          padding-top: 5px;
          border-top: 3px solid #333;
        }

        .legal a {
          margin: 10px 20px;
        }

        @media (max-width: 1000px) {
          .footer-container {
            grid-template-columns: 1fr;
          }
        }

        footer {
         background: linear-gradient(135deg, #a8e0da, #2c778d);
        }
      `}</style>

      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="logo">
            <i className="fas fa-hand-holding-heart"></i> FundHorizon
          </Link>
          <ul className="nav-links">
            <li><Link to="/"><b>Home</b></Link></li>
            {/* <li><Link to="/campaigns"><b>Campaigns</b></Link></li> */}
            <li><Link to="/blogs"><b>Blogs/News</b></Link></li>
            <li><Link to="/volunteer"><b>Volunteer with Us</b></Link></li>
            <li><Link to="/about"><b>About Us</b></Link></li>
          </ul>
          <ul className="nav-links">
            <li><Link to="/donate" className="donate-btn"><b>Donate Monthly</b></Link></li>
          </ul>
        </div>
      </nav>

      <section className="donation-page">
        <h2 style={{ textAlign: "center" }}>Support Our Verified Projects</h2>
        <div className="campaign-grid">
          {campaigns.map((campaign, index) => (
            <div key={index} className="campaign">
              <img src={campaign.image} alt={campaign.title} style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "10px" }} />
              <h3>{campaign.title}</h3>
              <p>{campaign.raised} raised, {campaign.left} left</p>
              <button className="donate-btn" onClick={handleDonateClick}>
                Donate Now
              </button>
            </div>
          ))}
        </div>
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
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/campaigns">Campaigns</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
            </ul>
          </div>

          <div className="footer-section support">
            <h3>Support & Resources</h3>
            <ul>
              <li><Link to="/start-fundraiser">Start a Fundraiser</Link></li>
              <li><Link to="/corporate-giving">Corporate Giving</Link></li>
              <li><Link to="/volunteer">Volunteer with Us</Link></li>
              <li><Link to="/success-stories">Success Stories</Link></li>
              <li><Link to="/blogs">Blog / News</Link></li>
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
              <Link to="/terms">Terms & Conditions</Link> | 
              <Link to="/privacy">Privacy Policy</Link> | 
              <Link to="/refund">Refund Policy</Link>
            </p>
            <p>© 2025 Donation Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DonateMonthly
        