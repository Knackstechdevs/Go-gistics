import React, { useContext } from "react";
import "./Testimonials.css";
import { Clock, Star, MoveRight } from "lucide-react";
import { assets, testimonialsData } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";

const Testimonials = () => {
  const { handleNext, handlePrev, currentIndex } = useContext(StoreContext);

  // Get 3 testimonials starting at currentIndex; loop if needed
  const visibleTestimonials = testimonialsData.slice(
    currentIndex,
    currentIndex + 3
  );
  if (visibleTestimonials.length < 3) {
    visibleTestimonials.push(
      ...testimonialsData.slice(0, 3 - visibleTestimonials.length)
    );
  }

  return (
    <>
      <div id="Testimonials" className="testimonials">
        <div className="testimonials-header-text">
          <h2>
            Check out what our <br />
            awesome client's say
          </h2>
        </div>
        <div className="testimonials-icon">
          <div className="icon" onClick={handlePrev}>
            <MoveRight color="#f5f5f5" />
          </div>
          <div className="icon" onClick={handleNext}>
            <MoveRight color="#f5f5f5" />
          </div>
        </div>
      </div>
      <div className="testimonials-cards">
        <div className="testimonials-cards-inner">
          {visibleTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimony">
                <img src={assets.Headshot} alt="" />
                <div className="testimony-details">
                  <h3>{testimonial.author}</h3>
                  <div className="icons">
                    <div className="icon"><Star /></div>
                    <div className="icon"><Star /></div>
                    <div className="icon"><Star /></div>
                    <div className="icon"><Star /></div>
                    <div className="icon"><Star /></div>
                  </div>
                </div>
              </div>
              <p>{testimonial.text}</p>
              <h3><div className="icon"> <Clock /></div>recent days</h3>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Testimonials;
