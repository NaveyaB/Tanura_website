import "./WhyTanura.css";

const features = [
  {
    number: "01",
    title: "Freshly Made, Every Day",
    description:
      "Every treat is freshly prepared in our kitchen using quality ingredients and a whole lot of love.",
  },
  {
    number: "02",
    title: "Quality You Can Taste",
    description:
      "We believe the finest ingredients and thoughtful baking make every bite truly memorable.",
  },
  {
    number: "03",
    title: "Made for Your Moments",
    description:
      "From little celebrations to grand occasions, we create treats that make moments sweeter.",
  },
  {
    number: "04",
    title: "Crafted with Love",
    description:
      "Every detail, from the first mix to the final decoration, is made with care and passion.",
  },
];

function WhyTanura() {
  return (
    <section className="why-tanura">
      {/* Decorative background images */}
      <img
        src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=500&q=85"
        className="why-decor why-decor-left"
        alt=""
      />

      <img
        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=85"
        className="why-decor why-decor-right"
        alt=""
      />

      <div className="why-container">
        <div className="why-header">
          <span className="why-eyebrow">THE TANURA DIFFERENCE</span>

          <h2>
            Why <span>Tanura?</span>
          </h2>

          <p>
            More than just baked goods, we create little moments of happiness
            through flavour, freshness and love.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature) => (
            <div className="why-card" key={feature.number}>
              <span className="why-number">{feature.number}</span>

              <div className="why-card-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>

              <span className="why-card-line"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyTanura;