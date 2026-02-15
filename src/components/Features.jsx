import React from 'react';
import { FaTrophy, FaUserGraduate, FaShieldAlt, FaHandsHelping } from 'react-icons/fa';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <FaTrophy />,
      title: "100% Pass Rate",
      description: "Consistently achieving 100% pass rate in all Cambridge examinations with 86% A's & B's."
    },
    {
      icon: <FaUserGraduate />,
      title: "Guaranteed University Entrance",
      description: "University entrance guaranteed for all qualifying students based on past performance."
    },
    {
      icon: <FaShieldAlt />,
      title: "Academic Continuity",
      description: "Full scholarship granted in the event of breadwinner's death or total permanent disability."
    },
    {
      icon: <FaHandsHelping />,
      title: "Dedicated Counselling",
      description: "Counselling hotline exclusively for our students' wellbeing and guidance."
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-title">
          <span className="section-subtitle">Why Choose Us</span>
          <h2>What Takes Us Beyond Outstanding</h2>
          <p>We are committed to providing a nurturing, inclusive, and academically driven environment where every student can thrive.</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
