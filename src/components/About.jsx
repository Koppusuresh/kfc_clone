import { Component } from "react";

export default class About extends Component {
    render() {
        return (
            <div className="about-container">
                <h1>About KFC India</h1>

                <section className="about-section">
                    <img 
                        src="https://online.kfc.co.in/static/media/kfcAbout.abc123.jpg" 
                        alt="KFC History" 
                    />
                    <div className="about-text">
                        <h2>Our Story</h2>
                        <p>
                            KFC (Kentucky Fried Chicken) has been serving
                            its delicious fried chicken across the globe
                            since 1952. In India, KFC brings the same
                            world-famous taste, specially crafted for
                            Indian food lovers.
                        </p>
                    </div>
                </section>

                <section className="about-section reverse">
                    <div className="about-text">
                        <h2>Our Vision</h2>
                        <p>
                            At KFC, we aim to serve fresh, hot, and
                            tasty chicken to every customer. Our focus
                            is on quality, consistency, and creating
                            memorable experiences in every meal.
                        </p>
                    </div>
                    <img 
                        src="https://online.kfc.co.in/static/media/kfcVision.abc123.jpg" 
                        alt="KFC Vision" 
                    />
                </section>

                <section className="about-section">
                    <img 
                        src="https://online.kfc.co.in/static/media/kfcCommunity.abc123.jpg" 
                        alt="KFC Community" 
                    />
                    <div className="about-text">
                        <h2>Community & Responsibility</h2>
                        <p>
                            We believe in giving back to the community.
                            From sustainable sourcing to local outreach
                            programs, KFC India is committed to making
                            a positive impact beyond the restaurant.
                        </p>
                    </div>
                </section>
            </div>
        );
    }
}
