import React, { useState } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      name: "Mr. Sanjeev Kulendran",
      role: "Parent of Award Recipient",
      text: "I believe that getting a certificate from an Internationally reputed institution is very good and I am glad the school introduced it to students as IT is very useful and a good path to pursue for their future. I appreciate the continued support from the teachers and the school in helping our children to achieve new heights.",
      avatar: "https://ui-avatars.com/api/?name=Sanjeev+Kulendran&background=1a4d7c&color=fff&size=100"
    },
    {
      name: "Mr. and Mrs. Jayatilleke",
      role: "Parents",
      text: "We are really thankful to the school for facilitating the ICT Starters programme for them as we can see the confidence level they have after completing the programme and have developed their ICT skills that they will use as a foundation to build up their future. We are glad and grateful to Wycherley for giving our children this opportunity.",
      avatar: "https://ui-avatars.com/api/?name=Jayatilleke&background=d4af37&color=fff&size=100"
    },
    {
      name: "Mr. Dushyandan",
      role: "Parent",
      text: "I would like to take this special opportunity to thank Wycherley International for introducing this examination for the first time in Sri Lanka and thank the ICT teacher who had given the best support on his achievement and would like to congratulate all the other students for their hard work.",
      avatar: "https://ui-avatars.com/api/?name=Dushyandan&background=1a4d7c&color=fff&size=100"
    }
  ];

  const nextTestimonial = () => {
    setCurrent((current + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="container-narrow">
        <div className="section-title">
          <span className="section-subtitle">Testimonials</span>
          <h2>What Parents Say About Us</h2>
          <p>Hear from our parent community about their experience with Wycherley</p>
        </div>

        <div className="testimonial-slider">
          <button className="slider-btn prev" onClick={prevTestimonial}>
            <FaChevronLeft />
          </button>

          <div className="testimonial-card">
            <FaQuoteLeft className="quote-icon" />
            <p className="testimonial-text">{testimonials[current].text}</p>
            <div className="testimonial-author">
              <img src={testimonials[current].avatar} alt={testimonials[current].name} />
              <div>
                <h4>{testimonials[current].name}</h4>
                <p>{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          <button className="slider-btn next" onClick={nextTestimonial}>
            <FaChevronRight />
          </button>
        </div>

        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === current ? 'active' : ''}`}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
