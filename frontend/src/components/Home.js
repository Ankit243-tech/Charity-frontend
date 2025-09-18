
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

import DonationChatbot from './DonationChatbot';


const Home = () => {
 
  const navigate = useNavigate();

  const redirectToAdminLogin = () => {
    navigate('/admin-login'); // Assuming the route for AdminLoginPage.js is '/admin-login'
  };


  const redirectToSignIn = () => {
    // Replace with your actual sign-in redirection logic
    alert('Redirecting to sign-in page (This is a placeholder)');
  };

  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Donation Platform</title>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* style.css */
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              margin: 0;
              padding: 0;
              color: #333;
            }
              /* Navbar Styles */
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

            
}



/* Hero Section */
.hero-section {
  text-align: center;
  padding: 40px 20px;
}

/* Carousel Section */
.carousel-section {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 40px auto;
  padding: 0 20px;
}

/* Carousel Container */
.carousel {
  width: 100%;
  max-width: 960px; /* Responsive container */
  overflow: hidden;
  position: relative;
}

/* Inner Carousel Track */
.carousel-inner {
  display: flex;
  gap: 20px;
  animation: slide 12s infinite linear;
}

/* Individual Slides */
.carousel-inner img {
  width: 300px;
  height: 200px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

/* Animation */
@keyframes slide {
  0% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-320px);
  }
  50% {
    transform: translateX(-640px);
  }
  75% {
    transform: translateX(-960px);
  }
  100% {
    transform: translateX(0);
  }
}

/* Optional: Make it Responsive on Smaller Screens */
@media (max-width: 768px) {
  .carousel-inner img {
    width: 250px;
    height: 160px;
  }
}

@media (max-width: 480px) {
  .carousel-inner img {
    width: 200px;
    height: 140px;
  }
}



            .container {
              width: 80%;
              max-width: 1200px;
              margin: 0 auto;
              padding: 20px 0;
            }

            .hero-section {
              background-image: url('banner.jpg');
              background-size: cover;
              background-position: center;
              background-repeat: no-repeat;
              color: #333;
              text-align: center;
              padding: 160px 0;
              position: relative;
            }

            .hero-section::before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              background-color: rgba(255, 255, 255, 0.066); /* Adjust the alpha value for brightness */
            }

            .hero-content {
              max-width: 800px;
              margin: 0 auto;
              position: relative;
              z-index: 1;
            }

            .hero-section h1 {
              font-size: 3em;
              margin-bottom: 20px;
            }

            .hero-section p {
              font-size: 1.2em;
              margin-bottom: 30px;
            }

            .hero-section a {
              background-color: #075e54;
              color: white;
              padding: 15px 30px;
              border-radius: 5px;
              text-decoration: none;
              font-size: 1.2em;
              transition: background-color 0.3s ease;
              display: inline-block; /* Make the <a> a block-level element */
              margin-top: 20px; /* Add some space between the text and the button */
            }

            .hero-section a:hover {
              background-color: #ff5252;
            }

            .cta-button {
              background-color: #ff5252;
              color: white;
              padding: 15px 30px;
              border-radius: 5px;
              text-decoration: none;
              font-size: 1.2em;
              transition: background-color 0.3s ease;
            }

            .cta-button:hover {
              background-color: #ff5252;
            }

            .impact-stories {
              padding: 60px 0;
              background-color: #f9f9f9;
              margin-top: -70px;
            }

            .impact-stories .container {
              width: 80%;
              max-width: 1200px;
              margin: 0 auto;
            }

            .impact-stories h2 {
              text-align: center;
              margin-bottom: 40px;
              color: #333;
            }

            .story {
              display: flex;
              margin-bottom: 40px;
              background-color: white;
              border-radius: 8px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
              overflow: hidden;
            }

            .story-image {
              flex: 1;
            }

            .story-image img {
              width: 100%;
              height: auto;
              object-fit: cover;
            }

            .story-content {
              flex: 2;
              padding: 30px;
            }

            .story-content h3 {
              margin-bottom: 15px;
              color: #d99d9d;
            }

            .story-content p {
              margin-bottom: 20px;
              color: #555;
              line-height: 1.6;
            }

            .impact-numbers {
              display: flex;
              align-items: center;
              margin-bottom: 15px;
              color: #c27272;
            }

            .impact-numbers i {
              font-size: 1.5em;
              margin-right: 10px;
            }

            .impact-numbers span {
              font-weight: bold;
            }

            .testimonial {
              background-color: #f0f8ff;
              padding: 15px;
              border-radius: 5px;
              font-style: italic;
              color: #666;
            }

            @media (max-width: 508px) {
              .story {
                flex-direction: column;
              }
              .story-image {
                margin-top: 20px; /* Adjust the value for desired spacing */
                text-align: center; /* Center the image horizontally */
              }
              .story-image img {
                max-width: 100%; /* Ensure the image doesn't overflow */
                height: auto;
              }
            }

            /*future campains start*/
            .featured-campaigns {
              background: linear-gradient(to right, #fdfcfd, #f9f8f8);
              padding: 1.5px 10px;
              text-align: center;
              margin-top: -70px;
            }

            .featured-campaigns h2 {
              font-size: 2.5rem;
              font-weight: bold;
              color: #333;
              margin-bottom: 30px;
            }

            .campaign-grid {
              display: flex;
              justify-content: center;
              gap: 30px;
              flex-wrap: wrap;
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
              border-radius: 10px;
            }

            .campaign h3 {
              font-size: 1.2rem;
              font-weight: bold;
              margin: 15px 0;
            }

            .progress-bar {
              background: #e8baba;
              border-radius: 10px;
              height: 10px;
              width: 100%;3
              margin: 10px 0;
              position: relative;
              overflow: hidden;
            }

            .progress {
              height: 100%;
              background: linear-gradient(to right, #ff5252, #ff7eb3);
              border-radius: 10px;
            }

            .campaign p {
              font-size: 0.9rem;
              color: #333;
              margin-bottom: 15px;
            }

            .donate-button {
              background: #ff5252;
              color: #fff;
              padding: 10px 15px;
              border-radius: 20px;
              font-size: 0.9rem;
              text-decoration: none;
              transition: background 0.3s ease;
              display: inline-block;
            }

            .donate-button:hover {
              background: #d84343;
            }

            /*future campains end*/

            /*how it works start*/

            .starthow {
              font-family: Arial, sans-serif;
              background-color: #f9f9f9;
              text-align: center;
              padding: 80px 20px;
            }

            .how-it-works {
              display: flex;
              justify-content: center;
              align-items: center;
              gap: 40px;
              flex-wrap: wrap;
            }
            .step {
              background: #fff;
              padding: 20px;
              border-radius: 15px;
              box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
              width: 250px;
              transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            .step:hover {
              transform: translateY(-10px);
              box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.2);
            }
            .step i {
              font-size: 40px;
              color: #ff6b6b;
              margin-bottom: 10px;
            }
            .step h3 {
              color: #333;
              margin-bottom: 10px;
            }
            .step p {
              color: #666;
              font-size: 14px;
            }
            @media (max-width: 768px) {
              .how-it-works {
                flex-direction: column;
              }
            }
            /*how it works end*/

            /*testimonial start*/
            .test {
              font-family: Arial, sans-serif;
              background: linear-gradient(to right, #fce4ec, #f8bbd0);
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              margin: 0;
            }
            .testimonial-container {
              background: white;
              width: 500px;
              padding: 20px;
              border-radius: 10px;
              box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
              text-align: center;
              position: relative;
              overflow: hidden;
            }
            .testimonial {
              display: none;
              flex-direction: column;
              align-items: center;
            }
            .testimonial img {
              width: 80px;
              height: 80px;
              border-radius: 50%;
              margin-bottom: 10px;
              border: 3px solid #e91e63;
            }
            .testimonial.active {
              display: flex;
            }
            .nav-buttons {
              display: flex;
              justify-content: center;
              margin-top: 15px;
            }
            .nav-buttons button {
              background: #e91e63;
              color: white;
              border: none;
              padding: 10px 15px;
              margin: 0 5px;
              border-radius: 5px;
              cursor: pointer;
            }
            /*testimonail end*/

            /* General Section Styling */
            .get-involved {
              text-align: center;
              padding: 20px 10px;
              background: linear-gradient(135deg, #ffffff, #ffffff);
              color: #333;
              margin-top: -40px; /* Pulls the section upwards */
            }

            .get-involved h3 {
              font-family: 'Poppins', sans-serif;
              font-size: 2rem;
              margin-bottom: 30px;
              color: #363333;
              font-weight: bold;
            }

            /* Grid Layout */
            .involvement-grid {
              display: flex;
              justify-content: center;
              gap: 30px;
              flex-wrap: wrap;
            }

            /* Individual Card Styling */
            .involvement-card {
              background: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
              width: 300px;
              text-align: center;
              transition: transform 0.3s ease, box-shadow 0.3s ease;
            }

            .involvement-card:hover {
              transform: translateY(-8px);
              box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
            }

            /* Icons */
            .involvement-card i {
              font-size: 2.5rem;
              color: #ff6b81;
              margin-bottom: 15px;
            }

            /* Headings */
            .involvement-card h3 {
              font-size: 1.5rem;
              margin-bottom: 10px;
              color: #333;
            }

            /* Buttons */
            .btn {
              display: inline-block;
              padding: 10px 20px;
              background: #ff6b81;
              color: white;
              border-radius: 25px;
              text-decoration: none;
              font-weight: bold;
              margin-top: 15px;
              transition: background 0.3s ease;
            }

            .btn:hover {
              background: #ff4757;
            }

            /* Responsive */
            @media (max-width: 768px) {
              .involvement-grid {
                flex-direction: column;
              }
            }

            /*payment option start*/
            @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600&display=swap');

            .pay {
              font-family: 'Poppins', sans-serif;
              background: linear-gradient(135deg, #f9f9f9, #f8f6f7);
              text-align: center;
              width: 95%;
              padding: 10px 20px;
            }
            .payment-section {
              background: rgba(255, 255, 255, 0.9);
              padding: 50px;
              border-radius: 20px;
              box-shadow: 0px 15px 35px rgba(0, 0, 0, 0.2);
              max-width: 850px;
              margin: auto;
              transition: transform 0.3s ease, box-shadow 0.3s ease;
              backdrop-filter: blur(10px);
            }
            .payment-section:hover {
              transform: translateY(-10px);
              box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.3);
            }
            .payment-section h2 {
              color: #333;
              margin-bottom: 15px;
              font-size: 30px;
              font-weight: 600;
            }
            .payment-section p {
              color: #555;
              font-size: 16px;
              margin-bottom: 30px;
              font-weight: 400;
            }
            .payment-methods {
              display: flex;
              justify-content: center;
              flex-wrap: wrap;
              gap: 25px;
            }
            .method {
              background: linear-gradient(135deg, #ff6b6b, #e63946);
              color: white;
              padding: 25px;
              border-radius: 15px;
              width: 160px;
              transition: all 0.3s ease;
              display: flex;
              flex-direction: column;
              align-items: center;
              box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.2);
              cursor: pointer;
              position: relative;
              overflow: hidden;
            }
            .method i {
              font-size: 40px;
              margin-bottom: 10px;
              transition: transform 0.3s ease;
            }
            .method p {
              font-size: 15px;
              font-weight: 500;
            }
            .method:hover {
              transform: scale(1.15);
              box-shadow: 0px 15px 30px rgba(0, 0, 0, 0.3);
            }
            .method:hover i {
              transform: rotateY(360deg);
            }
            .method::after {
              content: "";
              position: absolute;
              width: 120%;
              height: 120%;
              background: rgba(255, 255, 255, 0.2);
              top: -100%;
              left: -100%;
              transform: rotate(45deg);
              transition: all 0.5s ease;
            }
            .method:hover::after {
              top: 0;
              left: 0;
            }
            /*payment option ends*/

            .hh-stats-container {
              text-align: center;
              padding: 50px;
              background-color: #fff;
              border-radius: 8px;
              box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
              max-width: 800px;
              width: 90%;
              margin: 50px auto;
            }

            .hh-logo {
              font-size: 1.8em;
              font-weight: bold;
              color: #ff6b6b;
              margin-bottom: 10px;
              text-transform: uppercase;
              letter-spacing: 2px;
            }

            .hh-title {
              font-size: 1em;
              margin-bottom: 30px;
              color: #555;
              line-height: 0.5;
            }

            .hh-stats-grid {
              display: flex;
              justify-content: space-around;
              flex-wrap: wrap;
              margin-top: 30px;
            }

            .hh-stat-item {
              margin: 10px;
              text-align: center;
            }

            .hh-stat-number {
              font-size: 2.5em;
              font-weight: bold;
              color: #0a0b0c;
              margin-bottom: 10px;
            }

            .hh-stat-label {
              font-size: 1.1em;
              color: #777;
              text-transform: uppercase;
              letter-spacing: 1px;
            }

            /* Responsive Adjustments */
            @media (max-width: 800px) {
              .hh-stats-container {
                padding: 50px;
                width: 80%;
              }

              .hh-logo {
                font-size: 2em;
              }

              .hh-title {
                font-size: 1.6em;
              }

              .hh-stats-grid {
                justify-content: center;
              }

              .hh-stat-item {
                margin: 15px;
              }

              .hh-stat-number {
                font-size: 2em;
              }

              .hh-stat-label {
                font-size: 1em;
              }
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
              margin: 100 20px;
            }

            /* Responsive adjustments */
            @media (max-width: 1000px) {
              .footer-container {
                grid-template-columns: 1fr;
              }
            }

            footer {
             background: linear-gradient(135deg, #a8e0da, #2c778d);
            }

            /* Styles for the admin login lock icon */
            .admin-login {
              position: relative;
              display: inline-flex;
              align-items: center;
              margin-left: 10px; /* Adjust spacing as needed */
              cursor: pointer; /* Add cursor pointer */
            }

            .admin-login i {
              color: #555; /* Adjust icon color */
              transition: color 0.3s ease;
            }

            .admin-login:hover i {
              color: #a53030; /* Change color on hover */
            }

            .admin-login .admin-tooltip {
              visibility: hidden;
              width: 98px;
              background-color: black;
              color: #fff;
              text-align: center;
              border-radius: 6px;
              padding: 5px 0;
              position: absolute;
              z-index: 1;
              bottom: 125%;
              left: 50%;
              margin-left: -60px;
              opacity: 0;
              transition: opacity 0.3s;
            }

            .admin-login .admin-tooltip::after {
              content: "";
              position: absolute;
              top: 100%;
              left: 50%;
              margin-left: -5px;
              border-width: 5px;
              border-style: solid;
              border-color: black transparent transparent transparent;
            }

            .admin-login:hover .admin-tooltip {
              visibility: visible;
              opacity: 1;
            }
          `,
        }}
      />
      <nav className="navbar">
        <div className="navbar-container">
          <a href="#" className="logo">
            <i className="fas fa-hand-holding-heart" /> FundHorizon
          </a>
          <ul className="nav-links">

           <li><Link to="/"><b>Home</b></Link></li> 
            
            
            <li><Link to="/blogs"><b>Blogs/News</b></Link></li>
            
            <li><Link to="/Volunteer"><b>Volunteer with Us</b></Link></li>

            <li><Link to="/About"><b>About Us</b></Link></li>

          </ul>
          <ul className="nav-links">
          <li>
              <a href="Donate" className="donate-btn">
                <b>Donate Monthly</b>
              </a>
              <div className="admin-login" onClick={redirectToAdminLogin}>
                <i className="fas fa-lock"></i>
                <span className="admin-tooltip">Admin Login</span>
              </div>
            </li>

            
          </ul>
        </div>
      </nav>
      <header
  className="hero-section"
  style={{
    backgroundImage: 'url("/banner.jpg")',  // <-- background image here
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight: '85vh', // optional, to make it full screen height
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '20px',
  }}
>
  <div className="hero-content">
    <h1>Together, We Can Change Lives!</h1>
    <p>
      Join our global community in making a difference. Every donation
      counts.
    </p>
    <a
      href="https://chat.whatsapp.com/Hai5pm9EXKtJnpayKlcaC5"
      className="donate-btn"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        background: '#075E54',
        padding: '12px 10px',
        borderRadius: 25,
        textDecoration: 'none',
        fontSize: '1rem',
        fontWeight: 'bold',
        color: 'white',
        marginTop: '20px',
      }}
    >
      <img
        src="/whatapp logo.jpg"
        alt="WhatsApp Logo"
        style={{ width: 20, height: 20, marginRight: 10 }}
      />
      Join Our Community
    </a>
  </div>
</header>

      <section className="impact-stories">
        <div className="container">
          <h2>Making the World a Better Place: Real Impact Stories</h2>
          <div className="story">
            <div
              className="story-image"
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <img
                src="food.jpg"
                alt="Meal Donation Story"
                style={{ maxWidth: '90%', height: '80%', display: 'block' }}
              />
            </div>
            <div className="story-content">
              <h3>Feeding Hope: 10,000 Meals Provided</h3>
              <p>
                Meet Aisha, a mother who struggled to feed her children. Thanks
                to your food donations, her family received nutritious meals,
                bringing smiles and renewed hope. Over 10,000 meals have been
                provided, changing lives across our community.
              </p>
              <div className="impact-numbers">
                <i className="fas fa-utensils" /> <span>10,000+ Meals</span>
              </div>
              <div className="testimonial">
                <p>
                  "The food donations saved my family. We are so grateful!" -
                  Aisha
                </p>
              </div>
            </div>
          </div>
          <div className="story">
            <div
              className="story-image"
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <img
                src="education.jpg"
                alt="education Donation Story"
                style={{ maxWidth: '90%', height: '85%', display: 'block' }}
              />
            </div>
            <div className="story-content">
              <h3>Empowering Futures: 50 Children Sponsored</h3>
              <p>
                Your educational sponsorships are transforming young lives. Meet
                Rahul, who dreamed of going to school. With your support, he's
                now excelling in his studies. 50 children have received
                sponsorships, opening doors to a brighter future.
              </p>
              <div className="impact-numbers">
                <i className="fas fa-graduation-cap" />{' '}
                <span>50+ Children Sponsored</span>
              </div>
              <div className="testimonial">
                <p>
                  "I can now dream of becoming a doctor, thanks to my sponsor!"
                  - Rahul
                </p>
              </div>
            </div>
          </div>
          <div className="story">
            <div
              className="story-image"
              
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <img
                src="medical.jpg"
                alt="medical Donation Story"
                style={{ maxWidth: '90%', height: '85%', display: 'block' }}
              />
            </div>
            <div className="story-content">
              <h3>Healing Hands: 200 Patients Treated</h3>
              <p>
                Your medical donations are providing life-saving treatments.
                Meet Maria, who received critical surgery. Thanks to your
                support, 200 patients have been treated, giving them a chance
                to live healthier lives.
              </p>
              <div className="impact-numbers">
                <i className="fas fa-hospital" />{' '}
                <span>200+ Patients Treated</span>
              </div>
              <div className="testimonial">
                <p>
                  "The surgery changed my life. I am forever grateful." - Maria
                </p>
              </div>
            </div>
          </div>
          <div className="story">
            <div
              className="story-image"
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <img
                src="fund.jpg"
                alt="Financial Aid Story"
                style={{ maxWidth: '90%', height: '85%', display: 'block' }}
              />
            </div>
            <div className="story-content">
              <h3>Building Homes: $500,000 in Financial Aid</h3>
              <p>
                Your financial aid is helping families rebuild their lives. Meet
                the community of Village X, who lost their homes in a disaster.
                With your generous donations, they are rebuilding their homes
                and lives. $500,000 has been raised, providing crucial support.
              </p>
              <div className="impact-numbers">
                <i className="fas fa-dollar-sign" /> <span>$500,000+ Raised</span>
              </div>
              <div className="testimonial">
                <p>
                  "We thought we had lost everything, but your support gave us
                  hope." - Village X Community Leader
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="featured-campaigns">
        <div className="container">
          <h2>Featured Campaigns</h2>
          <div className="campaign-grid">
            <div className="campaign">
              <img
                src="school.jpg"
                alt="Campaign 1"
                style={{
                  width: 300,
                  height: 201,
                  objectFit: 'cover',
                  borderRadius: 10,
                }}
              />
              <h3>Help Build a School</h3>
              <div className="progress-bar">
                <div className="progress" style={{ width: '70%' }} />
              </div>
              <p>Goal: $50,000 | Raised: $35,000</p>
              <button
                className="donate-btn"
                onClick={redirectToSignIn}
                style={{ display: 'block', margin: '0 auto' }}
              >
                Donate Now
              </button>
            </div>
            <div className="campaign">
              <img src="cleanwater.jpg" alt="Campaign 2" />
              <h3>Provide Clean Water</h3>
              <div className="progress-bar">
                <div className="progress" style={{ width: '90%' }} />
              </div>
              <p>Goal: $20,000 | Raised: $18,000</p>
              <button
                className="donate-btn"
                onClick={redirectToSignIn}
                style={{ display: 'block', margin: '0 auto' }}
              >
                Donate Now
              </button>
            </div>
            <div className="campaign">
              <img src="feedthehungry.jpg" alt="Campaign 3" />
              <h3>Feed the Hungry</h3>
              <div className="progress-bar">
                <div className="progress" style={{ width: '50%' }} />
              </div>
              <p>Goal: $30,000 | Raised: $15,000</p>
              <button
                className="donate-btn"
                onClick={redirectToSignIn}
                style={{ display: 'block', margin: '0 auto' }}
              >
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="starthow">
        <h2>How It Works</h2>
        <div className="how-it-works">
          <div className="step">
            <i className="fas fa-hand-holding-heart" />
            <h3>Choose a Cause</h3>
            <p>Select a campaign that you want to support.</p>
          </div>
          <div className="step">
            <i className="fas fa-lock" />
            <h3>Donate Securely</h3>
            <p>Make a safe and quick donation online.</p>
          </div>
          <div className="step">
            <i className="fas fa-smile" />
            <h3>See the Impact</h3>
            <p>Track how your donation is making a difference.</p>
          </div>
        </div>
      </section>
      <section className="get-involved">
        <div className="container">
          <h3>Get Involved</h3>
          <div className="involvement-grid">
            <div className="involvement-card">
              <i className="fas fa-hands-helping" />
              <h3>Volunteer</h3>
              <p>Sign up for on-ground help.</p>
              <Link to="/volunteer" className="btn">
    Volunteer Now
</Link>
              
            </div>
            <div className="involvement-card">
              <i className="fas fa-bullhorn" />
              <h3>Start a Fundraiser</h3>
              <p>Create your own campaigns.</p>
              <a href="#" className="btn">
                Start Now
              </a>
            </div>
            <div className="involvement-card">
              <i className="fas fa-handshake" />
              <h3>Corporate Giving</h3>
              <p>Partner for larger impact.</p>
              <a href="#" className="btn">
                Partner Up
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="pay">
        <div className="payment-section">
          <h2>Secure &amp; Transparent Payments</h2>
          <p>
            Your payments are fully encrypted and secure. We accept multiple
            payment methods for your convenience.
          </p>
          <div className="payment-methods">
            <a
              href="donate.html"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="method">
                <i className="fas fa-credit-card" />
                <p>Credit/Debit Cards</p>
              </div>
            </a>
            <a
              href="donate.html"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="method">
                <i className="fas fa-university" />
                <p>UPI &amp; Net Banking</p>
              </div>
            </a>
            <a
              href="donate.html"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="method">
                <i className="fab fa-paypal" />
                <p>PayPal</p>
              </div>
            </a>
            <a
              href="donate.html"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="method">
                <i className="fab fa-bitcoin" />
                <p>Crypto Donations</p>
              </div>
            </a>
          </div>
        </div>
      </section>
      <div className="hh-stats-container">
        <div className="hh-logo">FundHorizon</div>
        <div className="hh-title">
          India's most trusted online donation platform
        </div>
        <div className="hh-stats-grid">
          <div className="hh-stat-item">
            <div className="hh-stat-number">2.7M+</div>
            <div className="hh-stat-label">Donations</div>
          </div>
          <div className="hh-stat-item">
            <div className="hh-stat-number">15M+</div>
            <div className="hh-stat-label">Lives Impacted</div>
          </div>
          <div className="hh-stat-item">
            <div className="hh-stat-number">3000+</div>
            <div className="hh-stat-label">Verified Non Profits</div>
          </div>
          <div className="hh-stat-item">
            <div className="hh-stat-number">300+</div>
            <div className="hh-stat-label">Corporate Partners</div>
          </div>
        </div>
      </div>
      <section className="newsletter">
        <div className="container">
          <h2>Stay Inspired. Stay Connected.</h2>
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email to receive impact stories and new campaigns."
            />
            <button>Subscribe Now</button>
          </div>
        </div>
      </section>
      <footer>
        <div className="footer-container">
          <div className="footer-section branding">
            <h2>FundHorizon</h2>
            <p>
              Empowering change through generosity. Join us in making a
              difference!
            </p>
          </div>
          <div className="footer-section quick-links">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="About.html">About Us</a>
              </li>
              <li>
                <a href="#">Campaigns</a>
              </li>
              <li>
                <a href="#">How It Works</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
              <li>
                <a href="#">FAQs</a>
              </li>
            </ul>
          </div>
          <div className="footer-section support">
            <h3>Support &amp; Resources</h3>
            <ul>
              <li>
                <a href="#">Start a Fundraiser</a>
              </li>
              <li>
                <a href="#">Corporate Giving</a>
              </li>
              <li>
                <a href="vardan.jpg">Volunteer with Us</a>
              </li>
              <li>
                <a href="#">Success Stories</a>
              </li>
              <li>
                <a href="blogs.html">Blog / News</a>
              </li>
            </ul>
          </div>
          <div className="footer-section contact-info">
            <h3>Contact Information</h3>
            <p>
              <i className="fas fa-map-marker-alt" /> kluniversity,
              Vijayawada, India
            </p>
            <p>
              <i className="fas fa-envelope" /> 2300031561@kluniversity.in
            </p>
            <p>
              <i className="fas fa-phone" /> +91 8919165775
            </p>
          </div>
          <div className="footer-section social-newsletter">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#">
                <i className="fab fa-facebook" />
              </a>
              <a href="#">
                <i className="fab fa-twitter" />
              </a>
              <a href="#">
                <i className="fab fa-instagram" />
              </a>
              <a href="#">
                <i className="fab fa-linkedin" />
              </a>
            </div>
            <h3>Newsletter Subscription</h3>
            <p>Stay updated on our latest campaigns and success stories!</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email..." />
              <button>Subscribe</button>
            </div>
          </div>
          <div
            className="footer-section legal"
            style={{ textAlign: 'center', width: '550%' }}
          >
            <p>
              <a href="#">Terms &amp; Conditions</a> |
              <a href="#">Privacy Policy</a> |
              <a href="#">Refund Policy</a>
            </p>
            <p>© 2025 Donation Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;