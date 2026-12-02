import "./About.css";
import chefImage from "../assets/about-chef-2.jpg";

function About() {
    return (
        <section id="about" className="about-section">
            <div className="about-image">
                <img src={chefImage} alt="Woman preparing food" />
            </div>
            <div className="about-content">
                <h2>We believe cooking isn't about following recipes</h2>
                <p>it's about creating something delicious and unique</p>
                    <div className="stat">
                        <div className="stat-content">
                            <div className="stat-text">
                                <i className="fas fa-bowl-food"></i>
                            </div>
                            <div className="stat-text">
                                <h3>15+</h3>
                            </div>
                            <div className="stat-text">
                                <h3>YEARS OF CULINARY EXPERIENCE</h3>
                            </div>
                        </div>
                        <div className="stat-description">
                            <p>We blend professional culinary training, personalized coaching, and practical techniques to help you create delicious and unique dishes.</p>
                        </div>
                    </div>
                    </div>
                <section className="about-featuers">
                    <div className="feature">
                        <i className="fas fa-hat-chef"></i>
                        <h3>PERSONALIZED COACHING</h3>
                        <p>Tailored support to</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-bowl-food"></i>
                        <h3>PRACTICAL & EASY TO FOLLOW</h3>
                        <p>Simple techniques</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-leaf"></i>
                        <h3>ORGANIC & FRESH INGREDIENTS</h3>
                        <p>Only the best ingredients for your dishes</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-users"></i>
                        <h3>COMMUNITY & SUPPORT</h3>
                        <p>Cook, connect, and share your culinary journey with our community of food enthusiasts.</p>
                    </div>
                </section>
                </section>

    );
}
export default About;