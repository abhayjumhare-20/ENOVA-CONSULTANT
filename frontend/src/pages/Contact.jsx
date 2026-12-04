
import { useState } from "react";
import axios from "axios";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSubmitted(false);
    setError("");

    try {
      const response = await axios.post(
        `${API_URL}/api/contact/`,
        formData
      );

      if (response.status === 201) {
        setSubmitted(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      }
    } catch (err) {
      console.error("Contact API Error:", err);

      if (err.response?.data) {
        const errors = err.response.data;
        const firstError = Object.values(errors).flat()[0];
        setError(
          typeof firstError === "string"
            ? firstError
            : "Please check your form details."
        );
      } else {
        setError(
          "Unable to submit your enquiry. Please check your internet or try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">CONTACT US</span>

          <h1>
            Let's Start a
            <span className="text-teal"> Conversation.</span>
          </h1>

          <p>
            Have a question, an idea or a business challenge?
            We would love to hear from you.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">

          <div className="contact-info">
            <span className="eyebrow">
              <span className="eyebrow-line"></span>
              GET IN TOUCH
            </span>

            <h2>
              Let's Discuss Your
              <span className="text-teal"> Goals.</span>
            </h2>

            <p className="section-description">
              Share your requirements with us. Let's explore how
              practical consulting and strategic thinking can help
              your business move forward.
            </p>

            <div className="contact-detail">
              <div>
                <Mail size={21} />
              </div>

              <section>
                <h4>Email Us</h4>
                <p>info@enovaconsultant.com</p>
              </section>
            </div>

            <div className="contact-detail">
              <div>
                <Phone size={21} />
              </div>

              <section>
                <h4>Call Us</h4>
                <p>+91 XXXXX XXXXX</p>
              </section>
            </div>

            <div className="contact-detail">
              <div>
                <MapPin size={21} />
              </div>

              <section>
                <h4>Location</h4>
                <p>India</p>
              </section>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send Us an Enquiry</h3>

            <p>
              Fill out the form below and tell us how we can help.
            </p>

            {submitted && (
              <div className="form-success">
                <CheckCircle2 size={19} />
                <span>
                  Thank you! Your enquiry has been submitted successfully.
                </span>
              </div>
            )}

            {error && (
              <div className="form-error">
                {error}
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">Interested Service *</label>

                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Business Consulting">Business Consulting</option>
                  <option value="Strategy & Planning">Strategy & Planning</option>
                  <option value="Growth & Marketing">Growth & Marketing</option>
                  <option value="Financial Advisory">Financial Advisory</option>
                  <option value="Technology Solutions">Technology Solutions</option>
                  <option value="Management Consulting">Management Consulting</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message *</label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Enquiry"}
              {!loading && <Send size={17} />}
            </button>

            <p className="form-note">
              Your enquiry will be securely submitted to our server.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}

export default Contact;
