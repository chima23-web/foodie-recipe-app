import { useState } from "react";
import "./Contact.css";

function Contact() {
    const [formMessage, setFormMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        setFormMessage("Your message has been sent successfully!");

        e.target.reset();
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">

                <div className="contact-content">
                    <h2>Chat with our Team</h2>
                    <p>Need to help with something?</p>

                    <form className="contact-form" onSubmit={handleSubmit}>

                        <div className="name-fields">
                            <input
                                type="text"
                                placeholder="First Name"
                                required
                            />

                            <input
                                type="text"
                                placeholder="Last Name"
                                required
                            />
                        </div>

                        <input
                            type="email"
                            placeholder="Email"
                            required
                        />

                        <input
                            type="tel"
                            placeholder="Phone"
                            required
                        />

                        <textarea
                            placeholder="Message"
                            required
                        ></textarea>

                        <button type="submit">Get in touch</button>
                    </form>

                    {formMessage && (
                        <p className="form-message">{formMessage}</p>
                    )}
                </div>

                <div className="contact-image">
                    {/* Add your image here */}
                </div>

            </div>
        </section>
    );
}

export default Contact;