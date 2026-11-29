import { Link } from "react-router"

function Homepage() {
  return (
    <main className="homepage">

      {/* Hero Section */}
      <section className="home-hero">

        <div className="home-hero-content">
          <span className="home-label">
            ✦ DISCOVER · EXCHANGE · REHOME
          </span>

          <h1>
            Give furniture
            <span> a second life.</span>
          </h1>

          <p>
            Find beautiful pre-loved furniture, exchange pieces
            you no longer need, and give every item a new story.
          </p>

          <div className="home-hero-buttons">
            <Link to="/furniture" className="home-primary-btn">
              Explore Furniture
              <span>→</span>
            </Link>

            <a href="#how-it-works" className="home-secondary-btn">
              How it works
            </a>
          </div>

          <div className="home-hero-note">
            <span>♡</span>
            Better spaces, less waste.
          </div>
        </div>

        {/* Decorative Furniture Visual */}
        <div className="home-hero-visual">
          <div className="hero-circle"></div>

          <div className="hero-main-card">
            <div className="hero-card-top">
              <span>REHOME COLLECTION</span>
              <span>✦</span>
            </div>

            <div className="hero-furniture-illustration">
              <span>🛋️</span>
            </div>

            <div className="hero-card-bottom">
              <div>
                <h3>A fresh beginning</h3>
                <p>Every piece deserves another home.</p>
              </div>
              <span className="hero-heart">♡</span>
            </div>
          </div>

          <div className="hero-floating-card">
            <span>♻️</span>
            <div>
              <strong>Give it another life</strong>
              <p>Make reuse beautiful</p>
            </div>
          </div>

          <span className="hero-decoration">✧</span>
        </div>

      </section>

      {/* How It Works */}
      <section className="home-how-section" id="how-it-works">

        <div className="home-section-heading">
          <span>THE REHOME WAY</span>
          <h2>A simpler way to refresh your space.</h2>
          <p>
            Good furniture deserves more than one home.
            Here's how ReHome makes it happen.
          </p>
        </div>

        <div className="home-feature-grid">

          <div className="home-feature-card">
            <div className="home-feature-icon">⌕</div>
            <h3>Discover</h3>
            <p>
              Explore furniture pieces and find something
              that feels right for your space.
            </p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon">⇄</div>
            <h3>Exchange</h3>
            <p>
              Connect with other users and exchange
              furniture you no longer need.
            </p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon">♡</div>
            <h3>Give Again</h3>
            <p>
              Give furniture another chance and help
              create a more sustainable community.
            </p>
          </div>

        </div>
      </section>

      {/* Bottom Call to Action */}
      <section className="home-bottom-section">
        <div>
          <span>YOUR NEXT FAVORITE PIECE IS WAITING</span>
          <h2>Ready to find your next treasure?</h2>
          <p>Explore pieces waiting for their new home.</p>
        </div>

        <Link to="/furniture" className="home-bottom-btn">
          Browse Furniture →
        </Link>
      </section>

    </main>
  )
}

export default Homepage