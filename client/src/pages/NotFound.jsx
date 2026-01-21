import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
    return (
        <div className="notfound-container">
            <div className="notfound-overlay"></div>
            <div className="notfound-content">
                <span className="notfound-label">ERROR</span>
                <h1 className="notfound-code">404</h1>
                <h2 className="notfound-title">Oops, Page Not Found!</h2>
                <p className="notfound-desc">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
                <Link to="/" className="notfound-btn">
                    Back To Homepage
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
