import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <div className="hero-section">
                <h1 className="hero-title">Welcome to Article Summary</h1>
                <p className="hero-subtitle">
                    Create, share, and discover amazing articles from our community
                </p>
                <div className="hero-buttons">
                    <Link to="/articles" className="btn btn-primary">
                        Browse Articles
                    </Link>
                    <Link to="/register" className="btn btn-secondary">
                        Get Started
                    </Link>
                </div>
            </div>

            <div className="features-section">
                <Link to="/create-article" className="feature-card">
                    <div className="feature-icon">📝</div>
                    <h3>Create Articles</h3>
                    <p>Write and publish your own articles with ease</p>
                </Link>
                <Link to="/articles" className="feature-card">
                    <div className="feature-icon">🔍</div>
                    <h3>Discover Content</h3>
                    <p>Browse through a variety of articles and topics</p>
                </Link>
                <Link to="/register" className="feature-card">
                    <div className="feature-icon">👥</div>
                    <h3>Join Community</h3>
                    <p>Connect with other writers and readers</p>
                </Link>
            </div>
        </div>
    );
};

export default Home;
