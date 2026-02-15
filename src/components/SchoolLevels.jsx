import React from 'react';
import './SchoolLevels.css';

const SchoolLevels = () => {
  const levels = [
    {
      title: "Elementary School",
      grade: "Play Group – Grade 2",
      description: "Your little one is just starting school at Wycherley International School, the most important step in his or her life.",
      image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600"
    },
    {
      title: "Primary School",
      grade: "Grade 3 – Grade 5",
      description: "Having spent an approximate 6 years in the Elementary section, the kids now move into the Primary School.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600"
    },
    {
      title: "Junior School",
      grade: "Grade 6 – Grade 8",
      description: "As students progress on to the Junior School, they reach the academic competence level that covers Grade 6, 7 and 8.",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600"
    },
    {
      title: "Senior School",
      grade: "Grade 9 – Grade 12",
      description: "The Senior School provides an all-encompassing education in a co-educational environment.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600"
    }
  ];

  return (
    <section className="school-levels" id="levels">
      <div className="container">
        <div className="section-title">
          <span className="section-subtitle">Education Levels</span>
          <h2>School Pathway</h2>
          <p>A comprehensive education journey from early years to advanced level</p>
        </div>

        <div className="levels-grid">
          {levels.map((level, index) => (
            <div key={index} className="level-card">
              <div className="level-image">
                <img src={level.image} alt={level.title} />
                <div className="level-overlay">
                  <button className="btn btn-white">Learn More</button>
                </div>
              </div>
              <div className="level-content">
                <h3>{level.title}</h3>
                <p className="level-grade">{level.grade}</p>
                <p>{level.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SchoolLevels;
