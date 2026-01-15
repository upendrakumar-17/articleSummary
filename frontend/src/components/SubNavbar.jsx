import './SubNavbar.css';

const SubNavbar = ({ pageName, searchQuery, onSearchChange, showSearch = true }) => {
    return (
        <div className="sub-navbar">
            <div className="sub-navbar-container">
                <h1 className="page-name">{pageName}</h1>

                {showSearch && (
                    <div className="search-container">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search by title, tags, or content..."
                            value={searchQuery}
                            onChange={onSearchChange}
                        />
                        <svg
                            className="search-icon"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.35-4.35"></path>
                        </svg>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SubNavbar;
