import { Link } from "react-router-dom";
import "./SeasonalCollections.css";

const collections = [
  {
    id: 1,
    title: "Christmas Delights",
    subtitle: "A little magic in every bite",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=85",
    link: "/shop?collection=christmas",
    tag: "FESTIVE SPECIAL",
  },
  {
    id: 2,
    title: "Sweet Celebration",
    subtitle: "Make every celebration sweeter",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5c3?auto=format&fit=crop&w=900&q=85",
    link: "/shop?collection=celebration",
    tag: "CELEBRATION",
  },
  {
    id: 3,
    title: "Chocolate Obsession",
    subtitle: "For the love of chocolate",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    link: "/shop?collection=chocolate",
    tag: "CUSTOM FAVOURITE",
  },
  {
    id: 4,
    title: "The Gift Edit",
    subtitle: "Thoughtful treats, beautifully packed",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85",
    link: "/shop?collection=gifting",
    tag: "GIFTING",
  },
  {
    id: 5,
    title: "Weekend Indulgence",
    subtitle: "Your weekend deserves something sweet",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    link: "/shop?collection=weekend",
    tag: "LIMITED EDITION",
  },
];

function SeasonalCollections() {
  return (
    <section className="seasonal-section">
      <div className="seasonal-container">
        <div className="seasonal-heading">
          <span className="seasonal-eyebrow">SOMETHING SWEET, SOMETHING SPECIAL</span>

          <h2>
            Seasonal <span>Collections</span>
          </h2>

          <p>
            A season of flavours, thoughtfully curated to make your
            sweetest moments even more special.
          </p>
        </div>

        <div className="seasonal-grid">
          {collections.map((collection) => (
            <Link
              to={collection.link}
              className="seasonal-card"
              key={collection.id}
            >
              <img
                src={collection.image}
                alt={collection.title}
                className="seasonal-image"
              />

              <div className="seasonal-overlay">
                <span className="seasonal-tag">{collection.tag}</span>

                <div className="seasonal-card-info">
                  <h3>{collection.title}</h3>
                  <p>{collection.subtitle}</p>

                  <span className="seasonal-explore">
                    Explore Collection <span>↗</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SeasonalCollections;