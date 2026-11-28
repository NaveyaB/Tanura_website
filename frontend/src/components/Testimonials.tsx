import "./Testimonials.css";

const reviews = [
  {
    name: "Ananya S.",
    review:
      "The chocolate cake was absolutely delicious! It was beautifully presented and tasted even better than it looked. Definitely ordering again.",
    image: "https://i.pravatar.cc/100?img=47",
    rating: "5.0",
  },
  {
    name: "Priya R.",
    review:
      "Ordered cupcakes for my birthday and everyone loved them. The flavours were so fresh and the presentation was just perfect.",
    image: "https://i.pravatar.cc/100?img=44",
    rating: "4.9",
  },
  {
    name: "Kavin M.",
    review:
      "One of the best bakery experiences I've had. The brownies were rich, soft and genuinely worth every penny.",
    image: "https://i.pravatar.cc/100?img=12",
    rating: "5.0",
  },
  {
    name: "Meera V.",
    review:
      "Tanura made my anniversary cake so special. The custom design was exactly what I imagined. Loved every little detail!",
    image: "https://i.pravatar.cc/100?img=49",
    rating: "5.0",
  },
  {
    name: "Arjun K.",
    review:
      "Fresh, tasty and delivered beautifully. The cookies were my favourite. I can already see myself becoming a regular customer.",
    image: "https://i.pravatar.cc/100?img=14",
    rating: "4.8",
  },
  {
    name: "Divya P.",
    review:
      "Everything was so thoughtfully made. The texture, flavour and packaging made the whole experience feel premium.",
    image: "https://i.pravatar.cc/100?img=45",
    rating: "5.0",
  },
];

function Testimonials() {
  // Duplicate cards for seamless infinite scrolling
  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section className="testimonial-section">
      <div className="testimonial-heading">
        <span className="testimonial-eyebrow">LOVE, IN EVERY BITE</span>

        <h2>
          Words from <span>our customers</span>
        </h2>

        <p>
          The sweetest stories are the ones we share.
          Here's what our customers say about Tanura.
        </p>
      </div>

      <div className="testimonial-marquee">
        <div className="testimonial-track">
          {duplicatedReviews.map((review, index) => (
            <article
              className="testimonial-card"
              key={`${review.name}-${index}`}
            >
              <div className="testimonial-top">
                <h3>{review.name}</h3>
                <span className="testimonial-quote">“</span>
              </div>

              <p className="testimonial-review">{review.review}</p>

              <div className="testimonial-bottom">
                <img
                  src={review.image}
                  alt={review.name}
                  className="testimonial-avatar"
                />

                <div className="testimonial-rating">
                  <div className="testimonial-stars">★★★★★</div>
                  <span>{review.rating} / 5</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="testimonial-footer">
        <span>MADE WITH LOVE. SHARED WITH LOVE.</span>
      </div>
    </section>
  );
}

export default Testimonials;