import "./home.css";

export default function Home() {
  return (
    <div className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 className="hero-title">
          Build Your <span>Dynamic Portfolio</span>
        </h1>

        <p className="hero-subtitle">
          Create your profile, upload your avatar & cover image, and manage your portfolio with ease.
        </p>

        <a href="/register" className="hero-btn">
          Get Started
        </a>
      </div>
    </div>
  );
}
