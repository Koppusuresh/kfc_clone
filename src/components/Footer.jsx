import { Component } from "react";

export default class Footer extends Component {
    render() {
        return (
            <footer className="footer">
                <div className="footer-container">

                    {/* Logo */}
                    <div className="footer-section">
                        <img
                            src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg"
                            alt="KFC Logo"
                            className="footer-logo"
                        />
                        <p>
                            KFC brings you the best fried chicken experience
                            with delicious meals and exciting deals.
                        </p>
                    </div>

                    {/* Menu Links */}
                    <div className="footer-section">
                        <h4>KFC MENU</h4>
                        <ul>
                            <li>Chicken Buckets</li>
                            <li>Burgers</li>
                            <li>Box Meals</li>
                            <li>Snacks</li>
                            <li>Beverages</li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="footer-section">
                        <h4>SUPPORT</h4>
                        <ul>
                            <li>Help & Support</li>
                            <li>Order Tracking</li>
                            <li>Contact Us</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="footer-section">
                        <h4>FOLLOW US</h4>
                        <div className="social-icons">
                            <i className="fa-brands fa-facebook-f"></i>
                            <i className="fa-brands fa-instagram"></i>
                            <i className="fa-brands fa-twitter"></i>
                            <i className="fa-brands fa-youtube"></i>
                        </div>
                    </div>

                </div>

                <div className="footer-bottom">
                    © 2025 KFC India. All Rights Reserved.
                </div>

                
            </footer>
        );
    }
}
