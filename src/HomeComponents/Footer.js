import React from "react";
import bottomIcon from "../images/bottomIcon.png"
import socialmediaicon1 from "../images/Social icon (2).png"
import socialmediaicon2 from "../images/Social icon (3).png"
import socialmediaicon3 from "../images/Social icon (5).png"

import "../App.css"


export function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container ">
                {/* Left Section: Logo + Contact Info */}
                <div className="footer-Top">
                    <div className="d-flex ">
                        <img src={bottomIcon} style={{ width: "28px", height: "28px", marginRight: "5px" }}></img>
                        <h2 className="footer-logo">Positivus</h2>
                    </div>
                    {/* Center Section: Links */}
                    <div className="footer-links ">
                        <a href="#">About us</a>
                        <a href="#">Services</a>
                        <a href="#">Use Cases</a>
                        <a href="#">Pricing</a>
                        <a href="#">Blog</a>
                    </div>
                    <div className="accounts-bar d-none d-lg-flex">
                        <div className="icon-circle">
                            <i className="fab fa-linkedin-in"></i>
                        </div>
                        <div className="icon-circle">
                            <i className="fab fa-facebook-f"></i>
                        </div>
                        <div className="icon-circle">
                            <i className="fab fa-twitter"></i>
                        </div>
                    </div>

                </div>
                <div className="d-flex flex-wrap middlebox ">
                    <div className="footer-middle mt-5 d-flex gap-2" style={{ flexDirection: "column" }}>
                        <p className="contact-label">Contact us:</p>
                        <p>Email: info@positivus.com</p>
                        <p>Phone: 555-567-8901</p>
                        <p>Address: 1234 Main St<br />Moonstone City, Stardust State 12345</p>
                    </div>

                    <div className="footer-subscribe mt-4">
                        <div className="subscribe-box">
                            <input type="email" placeholder="Email" />
                            <button>Subscribe to news</button>
                        </div>
                    </div>

                    <div className="accounts-bar d-sm-flex d-lg-none">
                        <div className="icon-circle">
                            <i className="fab fa-linkedin-in"></i>
                        </div>
                        <div className="icon-circle">
                            <i className="fab fa-facebook-f"></i>
                        </div>
                        <div className="icon-circle">
                            <i className="fab fa-twitter"></i>
                        </div>
                    </div>


                </div>



            </div>

            <hr />
            <div className="footer-bottom">
                <p>© 2023 Positivus. All Rights Reserved.</p>
                <a href="#">Privacy Policy</a>
            </div>
        </footer >
    );
}
