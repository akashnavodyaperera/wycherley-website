import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import './CambridgePathway.css';

const CambridgePathway = () => {
  const pathways = [
    {
      title: "Cambridge Primary",
      age: "Age 5+ years",
      subjects: "10+ subjects including English, Mathematics and Science",
      color: "#3498db"
    },
    {
      title: "Cambridge Lower Secondary",
      age: "Age 11+ years",
      subjects: "10+ subjects including English, Mathematics and Science",
      color: "#9b59b6"
    },
    {
      title: "Cambridge Upper Secondary",
      age: "Age 14+ years",
      subjects: "Cambridge IGCSE™: 70+ subjects, Cambridge O Level: 40+ subjects",
      color: "#e74c3c"
    },
    {
      title: "Cambridge Advanced",
      age: "Age 16+ years",
      subjects: "Cambridge International AS & A Level: 50+ subjects",
      color: "#27ae60"
    }
  ];

  return (
    <section className="cambridge-pathway" id="cambridge">
      <div className="container">
        <div className="section-title">
          <span className="section-subtitle">Academic Excellence</span>
          <h2>Cambridge Pathway</h2>
          <p>A clear path for educational success from age 3 to 19</p>
        </div>

        <div className="pathway-timeline">
          {pathways.map((pathway, index) => (
            <React.Fragment key={index}>
              <div className="pathway-card" style={{ '--card-color': pathway.color }}>
                <div className="pathway-number">{index + 1}</div>
                <h3>{pathway.title}</h3>
                <p className="pathway-age">{pathway.age}</p>
                <p className="pathway-subjects">{pathway.subjects}</p>
                <button className="btn-link">Learn More <FaArrowRight /></button>
              </div>
              {index < pathways.length - 1 && (
                <div className="pathway-arrow">
                  <FaArrowRight />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CambridgePathway;
