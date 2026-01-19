import "./Contact.css";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");


    if (!formData.name || !formData.email || !formData.message) {
      setSubmitMessage("Please fill in all fields");
      setIsSubmitting(false);
      return;
    }


    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    
    const mailtoLink = `mailto:charmingathish01@gmail.com?subject=${subject}&body=${body}`;
    

    window.location.href = mailtoLink;
    
    
    setSubmitMessage("Opening your email client...");
    
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
      setSubmitMessage("Thank you for your message! I'll get back to you soon.");
    }, 1000);
  };

  return (
    <section id="contact">
      <h2>Contact Me</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          required
        ></textarea>
        
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send"}
        </button>
        
        {submitMessage && (
          <div className={`form-message ${submitMessage.includes("Thank you") ? "success" : "error"}`}>
            {submitMessage}
          </div>
        )}
      </form>
    </section>
  );
}

export default Contact;
