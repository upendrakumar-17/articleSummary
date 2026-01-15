import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './FloatingCreateButton.css';

const FloatingCreateButton = () => {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return null; // Don't show button if user is not logged in
    }

    return (
        <Link to="/create-article" className="floating-create-btn" title="Create Article">
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
        </Link>
    );
};

export default FloatingCreateButton;
