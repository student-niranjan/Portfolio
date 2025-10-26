import "./home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="Portfolio Banner"
          className="home-image"
        />
        <h1>Welcome to <span>My Dynamic Portfolio</span></h1>
        <p>
          Create your profile, upload your avatar and cover image, and manage your portfolio dynamically.
        </p>
        <a href="/register" className="home-btn">Get Started</a>
      </div>
    </div>
  );
}
