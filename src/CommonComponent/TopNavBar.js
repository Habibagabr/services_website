import React from 'react';
import '../App.css';
import icon from '../images/Icon.png';
import { Link, useLocation } from 'react-router-dom';



export function TopNavBar() {

    const Location = useLocation()
    const isDashboard = Location.pathname == '/dashboard'
    return (
        <nav className="navbar navbar-expand-lg mt-3">
            <div className="container-fluid d-flex justify-content-between align-items-center px-4">
                {/* Logo + Brand */}
                <div className='website-logo-div d-flex align-items-center'>
                    <img
                        src={icon}
                        alt='Logo'
                        style={{ width: "35px", height: "35px", marginRight: "10px" }}
                    />
                    <h2 style={{ fontSize: "30px", margin: 0 }}>Positivus</h2>
                </div>

                {/* Toggler for mobile */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Nav Links */}
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav align-items-center">
                        <li className="nav-item">
                            <a className="nav-link" href="#">About us</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Services</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Use Cases</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Pricing</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Blog</a>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link dashboard"
                                to={isDashboard ? "/" : "/dashboard"}
                            >
                                {isDashboard ? "Home" : "Dashboard"}
                            </Link>
                        </li>


                    </ul>
                </div>
            </div>
        </nav>
    );
}
