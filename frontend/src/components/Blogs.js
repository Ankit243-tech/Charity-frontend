import React, { useState } from "react";
import { Link } from "react-router-dom";

const Blogs = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showStoryModal, setShowStoryModal] = useState(false);
  const [showTrendingModal, setShowTrendingModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [selectedTrendingTopic, setSelectedTrendingTopic] = useState(null);
  const [email, setEmail] = useState("");

  const blogs = [
    {
      title: "Impact of Donations on Society",
      category: "healthcare",
      image: "blog1.jpg",
      description:
        "Discover how donations change lives and make a positive impact worldwide.",
    },
    {
      title: "Upcoming Fundraising Events",
      category: "education",
      image: "blog2.png",
      description:
        "Stay updated with the latest charity events and how you can participate.",
    },
    {
      title: "Success Stories of Donors",
      category: "environment",
      image: "blog3.jpg",
      description:
        "Meet the heroes behind the generous donations making a difference.",
    },
  ];

  const trendingTopics = {
    topic1: {
      title: "How Blockchain is Changing Charity",
      content:
        "Blockchain technology is revolutionizing the charity sector by improving transparency and reducing fraud. It allows donors to track their donations in real-time, ensuring that funds are used as intended. With smart contracts, administrative costs are reduced, and direct peer-to-peer donations become possible.",
    },
    topic2: {
      title: "The Future of Fundraising in Tech",
      content:
        "Technology is transforming the way fundraising works. From crowdfunding platforms to AI-powered donation recommendations, tech is making it easier for charities to reach wider audiences. The rise of mobile apps and social media also makes donating more accessible and engaging.",
    },
    topic3: {
      title: "Empowering Women Through Education",
      content:
        "Education is a powerful tool for empowering women worldwide. By investing in education, women gain better access to job opportunities and financial independence. Many organizations are working to provide scholarships, mentorship, and skill development programs to support women in achieving their goals.",
    },
  };

  const handleCategoryFilter = (category) => {
    setActiveCategory(category);
  };

  const handleOpenStoryModal = () => {
    setShowStoryModal(true);
  };

  const handleCloseStoryModal = () => {
    setShowStoryModal(false);
  };

  const handleOpenTrendingTopic = (topicKey) => {
    setSelectedTrendingTopic(trendingTopics[topicKey]);
    setShowTrendingModal(true);
  };

  const handleCloseTrendingModal = () => {
    setSelectedTrendingTopic(null);
    setShowTrendingModal(false);
  };

  const handleOpenNotificationModal = () => {
    setShowNotificationModal(true);
  };

  const handleCloseNotificationModal = () => {
    setShowNotificationModal(false);
  };

  const handleSubmitNotification = (e) => {
    e.preventDefault();
    if (email) {
      alert(
        `Thank you for subscribing! Notifications will be sent to ${email}`
      );
      setEmail("");
      handleCloseNotificationModal();
    }
  };

  return (
    <div>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
      />

      <style>{`
        /* Import Google Font */
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap');

        /* General Styling */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        body {
          background-color: #f9f9f9;
          color: #333;
          line-height: 1.6;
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
  
        /* Container */
        .container {
          max-width: 1100px;
          margin: auto;
          padding: 20px;
        }

        /* Categories */
        .categories {
          text-align: center;
          margin: 20px 0;
        }

        .categories h2 {
          font-size: 24px;
          margin-bottom: 10px;
          color: #2c3e50;
        }

        .category-list button {
          background: #ecf0f1;
          border: none;
          padding: 10px 15px;
          margin: 5px;
          cursor: pointer;
          border-radius: 5px;
          transition: 0.3s;
          font-size: 14px;
        }

        .category-list button:hover {
          background-color: #e74c3c;
          color: white;
        }

        /* Blog Section */
        .blog-section {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 50px; /* Added spacing */
        }

        .blog-card {
          background-color: #fff;
          padding: 15px;
          border-radius: 8px;
          width: 30%;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          text-align: center;
          transition: transform 0.3s ease;
        }

        .blog-card:hover {
          transform: scale(1.05);
        }

        /* Ensure all blog images are the same size */
        .blog-card img {
          width: 100%;
          height: 200px; /* Set a uniform height */
          object-fit: cover; /* Ensures images don't stretch */
          border-radius: 8px;
        }

        .blog-card h3 {
          margin-top: 10px;
          font-size: 18px;
          color: #2c3e50;
        }

        .blog-card p {
          font-size: 14px;
          color: #777;
        }

        /* Trending Section */
        .trending-section {
          margin: 40px 0;
          text-align: center;
        }

        .trending-section h2 {
          font-size: 22px;
          color: #2c3e50;
        }

        .trending-section ul {
          list-style: none;
          margin-top: 10px;
        }

        .trending-section ul li {
          margin: 8px 0;
        }

        .trending-section a {
          text-decoration: none;
          color: #e74c3c;
          font-weight: 500;
          transition: 0.3s;
        }

        .trending-section a:hover {
          color: #c0392b;
        }

        /* Modal */
        .modal {
          display: none;
          position: fixed;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.6);
        }

        .modal-content {
          background-color: #fff;
          padding: 20px;
          margin: 10% auto;
          width: 50%;
          border-radius: 8px;
          text-align: center;
          position: relative;
        }

        .close-btn {
          position: absolute;
          right: 15px;
          top: 10px;
          cursor: pointer;
          font-size: 22px;
          color: #e74c3c;
        }

        .close-btn:hover {
          color: #c0392b;
        }

        /* Notification Section */
        .notification-section {
          text-align: center;
          margin: 30px 0;
        }

        .notification-section button {
          background-color: #2c3e50;
          color: white;
          padding: 10px 15px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 16px;
          transition: 0.3s;
        }

        .notification-section button:hover {
          background-color: #e74c3c;
        }

        /* Stats Section */
        .stats-section {
          background-color: #f3f3f3;
          padding: 20px;
          text-align: center;
          border-radius: 8px;
          margin-bottom: 50px; /* Added spacing */
        }

        .stats-section h2 {
          font-size: 22px;
          color: #2c3e50;
        }

        .stats {
          display: flex;
          justify-content: space-around;
          margin-top: 15px;
        }
          
        .stats div {
          background: white;
          padding: 15px;
          border-radius: 8px;
          width: 30%;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .stats h3 {
          font-size: 20px;
          color: #e74c3c;
        }

        /* Success Stories */
        .success-stories {
          text-align: center;
          margin: 40px 0;
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .success-stories h2 {
          color: #2c3e50;
        }

        .success-stories p {
          font-size: 14px;
          color: #555;
        }

        .read-more {
          display: inline-block;
          margin-top: 10px;
          color: #e74c3c;
          font-weight: 500;
          text-decoration: none;
          transition: 0.3s;
          cursor: pointer;
        }

        .read-more:hover {
          text-decoration: underline;
        }

        /* Video Section */
        .video-section {
          text-align: center;
          margin-bottom: 50px; /* Added spacing */
        }

        .video-section iframe {
          width: 80%;
          height: 400px;
          border-radius: 8px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .blog-card {
            width: 100%;
          }
          
          .stats {
            flex-direction: column;
          }
          
          .stats div {
            width: 100%;
            margin-bottom: 15px;
          }
          
          .modal-content {
            width: 80%;
          }
        }
      `}</style>

      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="logo">
            <i className="fas fa-hand-holding-heart"></i> FundHorizon
          </Link>
          <ul className="nav-links">
            <li>
              <Link to="/">
                <b>Home</b>
              </Link>
            </li>

            <li>
              <Link to="/blogs">
                <b>Blogs/News</b>
              </Link>
            </li>
            <li>
              <Link to="/volunteer">
                <b>Volunteer with Us</b>
              </Link>
            </li>
            <li>
              <Link to="/about">
                <b>About Us</b>
              </Link>
            </li>
          </ul>
          <ul className="nav-links">
            <li>
              <Link to="/donate" className="donate-btn">
                <b>Donate Monthly</b>
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="container">
        {/* Categories Section */}
        <div className="categories">
          <h2>Categories</h2>
          <div className="category-list">
            <button onClick={() => handleCategoryFilter("all")}>All</button>
            <button onClick={() => handleCategoryFilter("healthcare")}>
              🏥 Healthcare
            </button>
            <button onClick={() => handleCategoryFilter("education")}>
              🎓 Education
            </button>
            <button onClick={() => handleCategoryFilter("environment")}>
              🌍 Environment
            </button>
            <button onClick={() => handleCategoryFilter("technology")}>
              💡 Technology
            </button>
          </div>
        </div>

        {/* Latest Blogs */}
        <h1 style={{ textAlign: "center" }}>Latest Blogs & News</h1>

        <div className="blog-section">
          {blogs.map(
            (blog, index) =>
              (activeCategory === "all" ||
                blog.category === activeCategory) && (
                <div
                  key={index}
                  className="blog-card"
                  data-category={blog.category}
                >
                  <img src={blog.image} alt="Blog Image" />
                  <h3>{blog.title}</h3>
                  <p>{blog.description}</p>
                </div>
              )
          )}
        </div>

        {/* Trending Topics */}
        <div className="trending-section">
          <h2>🔥 Trending Topics</h2>
          <ul>
            <li>
              <a href="#" onClick={() => handleOpenTrendingTopic("topic1")}>
                How Blockchain is Changing Charity
              </a>
            </li>
            <li>
              <a href="#" onClick={() => handleOpenTrendingTopic("topic2")}>
                The Future of Fundraising in Tech
              </a>
            </li>
            <li>
              <a href="#" onClick={() => handleOpenTrendingTopic("topic3")}>
                Empowering Women Through Education
              </a>
            </li>
          </ul>
        </div>

        {/* Trending Topic Modal */}
        {showTrendingModal && (
          <div
            id="trending-modal"
            className="modal"
            style={{ display: "block" }}
          >
            <div className="modal-content">
              <span className="close-btn" onClick={handleCloseTrendingModal}>
                &times;
              </span>
              <h3>{selectedTrendingTopic.title}</h3>
              <p>{selectedTrendingTopic.content}</p>
            </div>
          </div>
        )}

        {/* Notification Section */}
        <div className="notification-section">
          <button onClick={handleOpenNotificationModal}>
            Get Notifications
          </button>
        </div>

        {/* Notification Modal */}
        {showNotificationModal && (
          <div
            id="notification-modal"
            className="modal"
            style={{ display: "block" }}
          >
            <div className="modal-content">
              <span
                className="close-btn"
                onClick={handleCloseNotificationModal}
              >
                &times;
              </span>
              <h3>Subscribe for Notifications</h3>
              <form id="notification-form" onSubmit={handleSubmitNotification}>
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        )}

        {/* Statistics Section */}
        <div className="stats-section">
          <h2>📊 Impact So Far</h2>
          <div className="stats">
            <div>
              <h3>₹10M+</h3>
              <p>Raised for Education</p>
            </div>
            <div>
              <h3>1,000+</h3>
              <p>Active Volunteers</p>
            </div>
            <div>
              <h3>500+</h3>
              <p>Families Supported</p>
            </div>
          </div>
        </div>

        {/* Success Story Highlights */}
        <div className="success-stories">
          <h2>🌟 Success Stories</h2>
          <p>
            "Thanks to your support, Aisha’s family now has enough food and
            clean water!"
          </p>
          <a href="#" className="read-more" onClick={handleOpenStoryModal}>
            Read More
          </a>
        </div>

        {/* Success Story Modal */}
        {showStoryModal && (
          <div id="story-modal" className="modal" style={{ display: "block" }}>
            <div className="modal-content">
              <span className="close-btn" onClick={handleCloseStoryModal}>
                &times;
              </span>
              <h3>Aisha's Story: A Journey from Struggle to Hope</h3>
              <p>
                Aisha’s life was filled with uncertainty and fear. Living in a
                remote village, her family faced the harsh reality of food
                scarcity and unsafe drinking water. Her children often fell sick
                from waterborne diseases, and the nearest medical facility was
                miles away. Every day was a battle for survival.
              </p>
              <p>
                But hope arrived through your generosity. Your donations helped
                install a clean water well in the village, ensuring that Aisha’s
                family and other villagers could access safe drinking water
                without the fear of illness.
              </p>
              <p>
                This transformation was possible because of you. Every donation,
                no matter how small, creates ripples of change in the lives of
                families like Aisha’s. Thank you for being a beacon of hope. ❤️
              </p>
            </div>
          </div>
        )}

        {/* Video Section */}
        <div className="video-section">
          <h2>Watch Our Latest Campaigns</h2>
          <iframe
            src="https://www.youtube.com/embed/mPRXhNFPgwo"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
