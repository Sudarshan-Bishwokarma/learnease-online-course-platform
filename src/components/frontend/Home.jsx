import { Link } from "react-router-dom";
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Intro Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Welcome to Online Course Platform</h1>
          <p>
            Learn anytime, anywhere. Gain new skills and boost your career with our expert-led online courses.
          </p>
          <Link to="/course" className="btn-primary">
            Get Started
          </Link>
        </div>
        <div className="hero-image">
          <img src="/online.avif" alt="Online Learning" />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <p>
          We provide flexible learning, expert instructors, and certificates to help you grow personally and professionally.
        </p>
      </section>
    </div>
  );
};

export default Home;
