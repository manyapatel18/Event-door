import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Brand */}
                <div className="footer-brand">
                    <div className="footer-logo">
                        <span className="logo-icon">E</span>
                        <span className="logo-text">EventDoor</span>
                    </div>
                    <p className="footer-description">
                        Your all-in-one event planning platform.
                        Discover, compare, and book the perfect vendors for your special occasions.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-column">
                    <h4>Quick Links</h4>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Features</li>
                        <li>Find Vendors</li>
                    </ul>
                </div>

                {/* Vendors */}
                <div className="footer-column">
                    <h4>For Vendors</h4>
                    <ul>
                        <li>Become a Vendor</li>
                        <li>Vendor Benefits</li>
                        <li>Partner With Us</li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="footer-column">
                    <h4>Contact Us</h4>
                    <ul className="footer-contact">
                        <li>📧 hello@eventdoor.com</li>
                        <li>📞 +1 (555) 123-4567</li>
                        <li>📍 San Francisco, CA</li>
                    </ul>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer-bottom">
                © 2026 EventDoor. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
