import React from 'react';
import { FaTrophy, FaGraduationCap, FaGlobe, FaUsers } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FaTrophy />, number: "40+", label: "Years of Excellence" },
    { icon: <FaGraduationCap />, number: "100%", label: "Pass Rate" },
    { icon: <FaGlobe />, number: "1st", label: "Cambridge School in SL" },
    { icon: <FaUsers />, number: "1000+", label: "Alumni Network" }
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800" alt="Wycherley International School" />
            <div className="image-badge">
              <span className="badge-number">40</span>
              <span className="badge-text">Years</span>
            </div>
          </div>

          <div className="about-content">
            <span className="section-subtitle">About Us</span>
            <h2>Tradition • Education • Excellence</h2>
            <p>
              Wycherley International School – Colombo is one of the oldest International Schools in Sri Lanka, 
              founded in 1985 and situated at 232, Baudhaloka Mawatha, Colombo 7.
            </p>
            <p>
              Wycherley boasts of over 40 years of Academic Excellence that has resulted in exemplary 
              achievements of our students, with quality education on par with global standards. We are proud 
              to be the First and Only Comprehensive School following the Cambridge Curriculum from UKG 
              (Year 1) – Grade 12 in Sri Lanka.
            </p>

            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-content">
                    <h3>{stat.number}</h3>
                    <p>{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-primary">Learn More About Us</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
