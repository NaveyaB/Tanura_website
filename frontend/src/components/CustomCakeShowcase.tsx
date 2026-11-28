import React, { useState } from "react";
import "./CustomCakeShowcase.css";

const CustomCakeShowcase: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    flavour: "",
    size: "",
    design: "",
    quantity: "1",
    deliveryDate: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const closeModal = () => {
    setIsFormOpen(false);
    setSubmitted(false);
    setFormData({
      flavour: "",
      size: "",
      design: "",
      quantity: "1",
      deliveryDate: "",
      notes: "",
    });
  };

  return (
    <section className="custom-cake-section">
      <div className="custom-cake-container">
        {/* LEFT IMAGE */}
        <div className="custom-cake-visual">
          <div className="custom-cake-image-frame">
            <img
              src="https://images.unsplash.com/photo-1535254973040-607b95d7d4b4?auto=format&fit=crop&w=1000&q=85"
              alt="Beautiful custom celebration cake"
              className="custom-cake-main-image"
            />
          </div>

          <div className="custom-cake-image-decoration">
            <span>Made just</span>
            <span>for you ♡</span>
          </div>

          <div className="custom-cake-small-decoration">✳</div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="custom-cake-content">
          <span className="custom-cake-eyebrow">
            YOUR DREAM CAKE, OUR CRAFT
          </span>

          <h2>
            Made to celebrate
            <br />
            <span>your moments.</span>
          </h2>

          <p>
            Every celebration deserves a cake as special as the
            moment itself. Tell us your dream design, favourite
            flavours and little details — we'll turn them into
            something deliciously beautiful.
          </p>

          <div className="custom-cake-highlights">
            <div className="custom-highlight">
              <span className="custom-highlight-icon">♡</span>
              <div>
                <h4>Personalised Designs</h4>
                <p>Created around your ideas</p>
              </div>
            </div>

            <div className="custom-highlight">
              <span className="custom-highlight-icon">✳</span>
              <div>
                <h4>Freshly Made</h4>
                <p>Baked specially for your occasion</p>
              </div>
            </div>
          </div>

          <button
            className="custom-cake-cta"
            onClick={() => setIsFormOpen(true)}
          >
            Create Your Custom Cake
            <span>↗</span>
          </button>

          <div className="custom-cake-note">
            <span></span>
            Made with love, crafted just for you.
          </div>
        </div>
      </div>

      {/* CUSTOM CAKE FORM MODAL */}
      {isFormOpen && (
        <div
          className="custom-cake-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="custom-cake-modal">
            <button
              className="custom-cake-modal-close"
              onClick={closeModal}
              aria-label="Close form"
            >
              ×
            </button>

            {!submitted ? (
              <>
                <div className="custom-cake-modal-header">
                  <span>LET'S CREATE SOMETHING SWEET</span>
                  <h2>
                    Your dream <em>cake.</em>
                  </h2>
                  <p>
                    Share your ideas with us and we'll make your
                    celebration a little sweeter.
                  </p>
                </div>

                <form
                  className="custom-cake-form"
                  onSubmit={handleSubmit}
                >
                  <div className="custom-form-row">
                    <div className="custom-form-field">
                      <label htmlFor="flavour">Cake Flavour *</label>
                      <select
                        id="flavour"
                        name="flavour"
                        value={formData.flavour}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose flavour</option>
                        <option value="Chocolate">Chocolate</option>
                        <option value="Vanilla">Vanilla</option>
                        <option value="Red Velvet">Red Velvet</option>
                        <option value="Butterscotch">Butterscotch</option>
                        <option value="Black Forest">Black Forest</option>
                        <option value="Strawberry">Strawberry</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="custom-form-field">
                      <label htmlFor="size">Cake Size *</label>
                      <select
                        id="size"
                        name="size"
                        value={formData.size}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose size</option>
                        <option value="0.5 kg">0.5 kg</option>
                        <option value="1 kg">1 kg</option>
                        <option value="1.5 kg">1.5 kg</option>
                        <option value="2 kg">2 kg</option>
                        <option value="3 kg">3 kg</option>
                        <option value="Custom size">Custom size</option>
                      </select>
                    </div>
                  </div>

                  <div className="custom-form-row">
                    <div className="custom-form-field">
                      <label htmlFor="quantity">Quantity *</label>
                      <input
                        type="number"
                        id="quantity"
                        name="quantity"
                        min="1"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="custom-form-field">
                      <label htmlFor="deliveryDate">
                        Preferred Delivery Date *
                      </label>
                      <input
                        type="date"
                        id="deliveryDate"
                        name="deliveryDate"
                        min={new Date().toISOString().split("T")[0]}
                        value={formData.deliveryDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="custom-form-field">
                    <label htmlFor="design">
                      Design / Theme *
                    </label>
                    <input
                      type="text"
                      id="design"
                      name="design"
                      placeholder="e.g. Floral, Birthday, Minimalist..."
                      value={formData.design}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="custom-form-field">
                    <label htmlFor="notes">
                      Additional Requirements
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      placeholder="Tell us about colours, cake message, decorations or anything special..."
                      value={formData.notes}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    className="custom-cake-form-submit"
                  >
                    Send Cake Request <span>↗</span>
                  </button>

                  <p className="custom-cake-form-disclaimer">
                    Your request will be reviewed by our bakery team.
                  </p>
                </form>
              </>
            ) : (
              <div className="custom-cake-success">
                <span className="custom-cake-success-icon">♡</span>
                <h2>
                  Sweet idea <em>received!</em>
                </h2>
                <p>
                  Your cake preferences have been filled in
                  successfully in this demo. Connecting the form
                  to the backend will allow Tanura to receive
                  your actual request.
                </p>
                <button onClick={closeModal}>
                  Back to Tanura
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default CustomCakeShowcase;