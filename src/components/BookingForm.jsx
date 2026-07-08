import { useState } from "react";

const BookingForm = ({ selectedPackage }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Use formResponse endpoint (NOT viewform)
  const GOOGLE_FORM_ACTION = "https://docs.google.com/forms/d/e/1FAIpQLSe_1WwyJTXHmIkZXg7ggaf_Ete24td50HSeksejhhW-C-LwUg/formResponse";

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);

    // Submit using fetch
    fetch(GOOGLE_FORM_ACTION, {
      method: "POST",
      mode: "no-cors",
      body: formData
    })
    .then(() => {
      setSubmitted(true);
      setLoading(false);
    })
    .catch((err) => {
      console.error("Form submission error:", err);
      setLoading(false);
    });
  };

  return (
    <section className="booking-form-wrapper" id="booking-form">
      <div className="booking-form-card">
        <p className="booking-tagline">
          🌊 Paddle into Peace • Adventure Awaits
        </p>

        <h3 className="booking-form-title">
          Book Your Adventure
        </h3>

        {submitted ? (
          <div className="form-success-message" style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🚣‍♀️</div>
            <h4>Booking Request Sent!</h4>
            <p>We will contact you shortly to confirm your adventure.</p>
            <button className="hero-cta" onClick={() => setSubmitted(false)} style={{ cursor: 'pointer', marginTop: '20px' }}>
              Book Another
            </button>
          </div>
        ) : (
          <form 
            className="booking-form"
            onSubmit={handleFormSubmit}
          >
            {/* FULL NAME */}
            <div className="form-row">
              <div className="form-group">
                <label>Full Name <span>*</span></label>
                <input 
                  name="entry.2005620554" 
                  type="text" 
                  placeholder="Your full name" 
                  required 
                />
              </div>

              {/* EMAIL */}
              <div className="form-group">
                <label>Email</label>
                <input 
                  name="entry.1045781291" 
                  type="email" 
                  placeholder="you@example.com" 
                />
              </div>
            </div>

            <div className="form-row">
              {/* PHONE NUMBER */}
              <div className="form-group">
                <label>Phone Number <span>*</span></label>
                <input 
                  name="entry.1065046570" 
                  type="tel" 
                  placeholder="+91 XXXXX XXXXX" 
                  required 
                />
              </div>

              {/* PREFERRED DATE */}
              <div className="form-group">
                <label>Preferred Date <span>*</span></label>
                <input 
                  name="entry.1166974658" 
                  type="date" 
                  required 
                />
              </div>
            </div>

            {/* SELECT TOUR */}
            <div className="form-group">
              <label>Select Tour <span>*</span></label>
              <select 
                name="entry.839337160" 
                defaultValue={selectedPackage || ""} 
                required
              >
                <option value="" disabled>-- Choose a tour --</option>
                <option value="Kayaking">Kayaking</option>
                <option value="Duck Boat">Duck Boat</option>
              </select>
            </div>

            {/* NUMBER OF PARTICIPANTS */}
            <div className="form-group">
              <label>Number of Participants <span>*</span></label>
              <input 
                name="entry.395628407" 
                type="number" 
                min="1" 
                defaultValue="1" 
                required 
              />
            </div>

            {/* SPECIAL REQUESTS */}
            <div className="form-group">
              <label>Special Requests</label>
              <textarea 
                name="entry.1051313161" 
                rows="4" 
                placeholder="Any special requests?" 
              />
            </div>

            <button type="submit" className="btn-primary full-width" disabled={loading}>
              {loading ? "Sending..." : "Confirm Booking 🚣‍♀️"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default BookingForm;
