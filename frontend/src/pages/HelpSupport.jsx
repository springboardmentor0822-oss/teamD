import React, { useState } from "react";
import "./HelpSupport.css";
import { FaQuestionCircle, FaEnvelope, FaSearch } from "react-icons/fa";

function HelpSupport() {
    const [activeIndex, setActiveIndex] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        issueType: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.issueType || !formData.message) {
            alert("Please fill all fields.");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch("http://localhost:5000/api/support", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (response.ok) {
                alert("Request submitted successfully!");
                setFormData({ name: "", email: "", issueType: "", message: "" });
            } else {
                alert(data.message || "Failed to submit request.");
            }
        } catch (error) {
            console.error("Error submitting support request:", error);
            alert("An error occurred. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const faqs = [
        {
            question: "How to create a petition?",
            answer: "Go to the petitions section and click on 'Create New Petition'."
        },
        {
            question: "How to vote in polls?",
            answer: "Open polls, select your option, and submit your vote."
        },
        {
            question: "How to track petition status?",
            answer: "Go to 'My Petitions' and check status updates."
        },
        {
            question: "I am unable to login. What should I do?",
            answer: "Check credentials or reset your password."
        }
    ];

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="help-page">

            {/* HEADER */}
            <div className="help-header">
                <h1>Help & Support</h1>
                <p>We’re here to help you. Find answers or contact our support team.</p>
            </div>


            {/* QUICK HELP CARDS */}
            <div className="help-cards">
                <div className="help-card">
                    <FaQuestionCircle />
                    <h4>Petitions Help</h4>
                    <p>Learn how to create and manage petitions</p>
                </div>

                <div className="help-card">
                    <FaQuestionCircle />
                    <h4>Polls Help</h4>
                    <p>Understand how voting works</p>
                </div>

                <div className="help-card">
                    <FaEnvelope />
                    <h4>Account Issues</h4>
                    <p>Login, profile and account problems</p>
                </div>
            </div>

            {/* FAQ SECTION */}
            <div className="faq-section">
                <h2>Frequently Asked Questions</h2>

                {faqs.map((faq, index) => (
                    <div key={index} className="faq-item">
                        <div
                            className="faq-question"
                            onClick={() => toggleFAQ(index)}
                        >
                            {faq.question}
                            <span>{activeIndex === index ? "-" : "+"}</span>
                        </div>

                        {activeIndex === index && (
                            <div className="faq-answer">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* CONTACT FORM */}
            <div className="contact-section">
                <h2>Contact Support</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <select
                        name="issueType"
                        value={formData.issueType}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Issue Type</option>
                        <option value="Petition Issue">Petition Issue</option>
                        <option value="Poll Issue">Poll Issue</option>
                        <option value="Login Problem">Login Problem</option>
                        <option value="Other">Other</option>
                    </select>

                    <textarea
                        name="message"
                        placeholder="Describe your issue..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? "Submitting..." : "Submit Request"}
                    </button>
                </form>
            </div>

        </div>
    );
}

export default HelpSupport;