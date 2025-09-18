import React from 'react';
import { Link } from 'react-router-dom';

function Volunteer() {
  return (
    <div>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
      />
      <style>{`
        :root {
          --primary: #002855;
          --secondary: #92afe1, #D6E4F0;
          --accent: #ff4d4d;
          --text: #2d3436;
          --glass: rgba(255, 255, 255, 0.95);
        }

        body {
          font-family: 'Poppins', sans-serif;
          margin: 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          color: var(--text);
          min-height: 100vh;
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












//       .navbar {
//   background: linear-gradient(180deg, #a8e0da, #2c778d); /* Gradient background */
//   position: sticky;
//   top: 0;
//   z-index: 100;
// }

// .navbar-container {
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   padding: 18px 14px;
// }

// .logo {
//   color: rgb(9, 8, 8);
//   font-size: 24px;
//   font-weight: 690;
//   text-decoration: none;
//   display: flex;
//   align-items: center;
// }

// .logo i {
//     margin-right: 10px;
//   }

//   .nav-links {
//     list-style: none;
//     display: flex;
//   }

//   .nav-links li {
//     margin: 0 20px;
//   }

//   .nav-links a {
//     color: rgb(5, 5, 5);
//     text-decoration: none;
//     font-size: 16px;
//     transition: color 0.2s ease;
//   }

//   .nav-links a:hover,
//   .nav-links a.active {
//     color: #a53030;
//   }

//   .donate-btn {
//     background-color: #ff5252;
//     padding: 13px 20px;
//     border-radius: 5px;
//     font-weight: 500;
//   }

//   .donate-btn:hover {
//     background-color: #ff5252;
//   }

//   .login-btn {
//     background-color: #ff5252;
//     color: white;
//     padding: 10px 20px;
//     border-radius: 5px;
//     text-decoration: none;
//   }

//   .menu-toggle {
//     display: none;
//     color: white;
//     font-size: 24px;
//     cursor: pointer;
//   }
  
          


            // .content {
            //   padding: 50px;
            //   text-align: center;
            // }

            // /* Responsive Design */
            // @media (max-width: 768px) {
            //   .nav-links,
            //   .search-bar,
            //   .user-profile {
            //     display: none;
            //   }

            //   .menu-toggle {
            //     display: block;
            //   }

            //   .navbar-container {
            //     flex-wrap: wrap;
            //   }

            //   .nav-links.mobile-menu {
            //     display: flex;
            //     flex-direction: column;
            //     width: 100%;
            //    background: linear-gradient(135deg, #a8e0da, #2c778d);
            //     position: absolute;
            //     top: 60px;
            //     left: 0;
            //     padding: 10px;
            //   }

            //   .nav-links.mobile-menu li {
            //     margin: 10px 0;
            //   }
            }
        .container {
          max-width: 800px;
          margin: 50px auto;
          padding: 0 20px;
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .block {
          background: var(--glass);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 2.5rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
          transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          position: relative;
          overflow: hidden;
          text-align: center;
        }

        .block::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(0, 86, 179, 0.1), transparent);
          transform: rotate(45deg);
          transition: all 0.6s ease;
        }

        .block:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.1);
        }

        .block:hover::before {
          animation: shine 1.5s;
        }

        .block h2 {
          color: var(--primary);
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          position: relative;
          display: inline-block;
        }

        .block h2::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 3px;
          background: var(--accent);
        }

        .block p {
          font-size: 1rem;
          color: var(--text);
          margin: 10px 0;
        }

        .block p strong {
          color: var(--primary);
          font-weight: bold;
        }

        .block ul, .block ol {
          list-style: none;
          padding: 0;
        }

        .block li {
          padding: 15px;
          margin: 10px 0;
          background: rgba(0, 86, 179, 0.05);
          border-radius: 10px;
          transform: translateX(-20px);
          opacity: 0;
          animation: slideIn 0.5s forwards;
          counter-increment: list;
          font-size: 1rem;
          color: var(--text);
        }

        .block ol li::before {
          content: counter(list) ". ";
          color: var(--accent);
          font-weight: bold;
        }

        .apply-btn {
          display: inline-flex;
          align-items: center;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          padding: 15px 35px;
          border-radius: 30px;
          text-decoration: none;
          font-weight: 600;
          margin-top: 20px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .apply-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 86, 179, 0.2);
        }

        .block h3 {
          background: rgba(0, 86, 179, 0.08);
          padding: 15px;
          border-radius: 10px;
          margin: 20px 0;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .block h3:hover {
          transform: translateX(10px);
          background: rgba(0, 86, 179, 0.12);
        }

        footer {
          background-color: #239b93;
          color: white;
          text-align: center;
          padding: 40px 20px;
          margin-top: 100px;
          clip-path: polygon(0 20%, 100% 0, 100% 100%, 0 100%);
        }

        @keyframes shine {
          0% { left: -50%; }
          100% { left: 150%; }
        }

        @keyframes slideIn {
          to { transform: translateX(0); opacity: 1; }
        }

        @media (max-width: 768px) {
          .navbar-container {
            flex-direction: column;
            gap: 20px;
          }

          .nav-links {
            flex-direction: column;
            align-items: center;
            gap: 15px;
          }

          .container {
            max-width: 90%;
            margin: 30px auto;
            gap: 25px;
          }

          .block {
            padding: 1.8rem;
          }

          .block h2 {
            font-size: 1.5rem;
          }
        }

        .block li:nth-child(1) { animation-delay: 0.1s; }
        .block li:nth-child(2) { animation-delay: 0.2s; }
        .block li:nth-child(3) { animation-delay: 0.3s; }

        .testimonial {
          background: rgba(0, 86, 179, 0.05);
          padding: 20px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
          margin: 20px 0;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: block;
        }

        .testimonial p {
          font-size: 1rem;
          color: var(--text);
          line-height: 1.6;
        }

        .testimonial strong {
          color: var(--primary);
          font-weight: bold;
          display: block;
          margin-top: 10px;
        }

        .gallery {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 20px;
        }

        .gallery img {
          width: 100%;
          max-width: 250px;
          height: 180px;
          object-fit: cover;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .gallery img:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .block ul li strong {
          color: var(--primary);
          font-size: 1.1rem;
        }

        .block p a {
          color: var(--accent);
          font-weight: bold;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .block p a:hover {
          color: var(--primary);
          text-decoration: underline;
        }

        .block {
  background: var(--glass);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
  text-align: center; /* Centers text inside */
}

.block h2 {
  color: var(--primary);
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block; /* Ensures underline is aligned properly */
}

.block h2::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-40%); /* Centers the underline */
  width: 60px;
  height: 3px;
  background: var(--accent);
}

.block p {
  font-size: 1rem;
  color: var(--text);
  margin: 10px 0;
}

.block p strong {
  color: var(--primary);
  font-weight: bold;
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
                  <li><Link to="/About"><b>About Us</b></Link></li>
                </ul>
                <ul className="nav-links">
                  <li><Link to="/Donate" className="donate-btn"><b>Donate Monthly</b></Link></li>
                </ul>
                
              </div>
            </nav>

      <div className="container">
        <div className="block">
          <h2>Volunteer with us</h2>
          <p>Join us in making a difference. By volunteering, you contribute to meaningful causes and help create a better future.</p>
        </div>

        <div className="block">
          <h2>Volunteer Opportunities</h2>
          <p>You can contribute in various ways:</p>
          <ul>
            <li>On-Ground Volunteering</li>
            <li>Virtual Support</li>
            <li>Fundraising & Awareness</li>
          </ul>
        </div>

        <div className="block">
          <h2>How to Join?</h2>
          <p>Follow these simple steps:</p>
          <ol>
            <li>Click the link below</li>
            <li>Fill out the form with your details</li>
            <li>Submit and wait for our confirmation</li>
          </ol>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSfYq84j4Bd3juy-xnwSqGcb7MpfsF0XIbhjciWgp3bhiUx4mg/viewform?usp=sharing" className="apply-btn">
            <i className="fas fa-edit"></i> Apply Now
          </a>
        </div>

        <div className="block">
          <h2>Volunteer Testimonials</h2>
          <div className="testimonial">
            <p>"Volunteering with FundHorizon has been a life-changing experience. I met amazing people and made a real impact!"</p>
            <strong>- C Chetan., Volunteer</strong>
          </div>
          <div className="testimonial">
            <p>"The virtual support program allowed me to contribute from home while balancing my job. Highly recommend it!"</p>
            <strong>- Y Vardhan., Volunteer</strong>
          </div>
        </div>

        <div className="block">
          <h2>Volunteer Moments</h2>
          <div className="gallery">
            <img src="donatefood.jpeg" alt="Volunteers working together" />
            <img src="donateblod.jpg" alt="A fundraising event" />
            <img src="volenwork.jpg" alt="Team of volunteers" />
          </div>
        </div>

        <div className="block">
          <h2>Upcoming Events</h2>
          <ul>
            <li><strong>Food Drive - April 15, 2025</strong> (Kl University)</li>
            <li><strong>Beach Cleanup - May 2, 2025</strong> (Visakapatnam)</li>
            <li><strong>Virtual Awareness Campaign - May 20, 2025</strong> (Online)</li>
          </ul>
        </div>

        <div className="block">
          <h2>FAQs</h2>
          <h3>Do I need prior experience?</h3>
          <p>No, we welcome all willing to help.</p>
          <h3>Is it a paid opportunity?</h3>
          <p>No, all volunteer roles are unpaid but rewarding.</p>
          <h3>How will I be contacted?</h3>
          <p>After submitting the form, our team will reach out via email or phone.</p>
        </div>
      </div>

      <div class="block">
        <h2>Contact Us</h2>
        <p>If you have any questions, feel free to reach out:</p>
        <p><strong>Email:</strong> volunteer@fundhorizon.org</p>
        <p><strong>Phone:</strong> +91 8919165775</p>
    </div>
    

      <footer>
        &copy; 2025 FundHorizon. All Rights Reserved.
      </footer>
    </div>
  );
}

export default Volunteer
           