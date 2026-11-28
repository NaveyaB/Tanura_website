import { useEffect, useRef } from "react";
import "./InstagramGallery.css";

const galleryImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85",
    className: "insta-item insta-tall",
    speed: 0.12,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=900&q=85",
    className: "insta-item insta-wide",
    speed: -0.08,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    className: "insta-item insta-small",
    speed: 0.1,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    className: "insta-item insta-square",
    speed: -0.1,
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5c3?auto=format&fit=crop&w=900&q=85",
    className: "insta-item insta-tall",
    speed: 0.09,
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    className: "insta-item insta-wide",
    speed: -0.12,
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85",
    className: "insta-item insta-small",
    speed: 0.11,
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
    className: "insta-item insta-square",
    speed: -0.09,
  },
];

function InstagramGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const items = gallery.querySelectorAll<HTMLElement>(".insta-item");

    let frameId = 0;

    const updateParallax = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const rect = gallery.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        // Stop updating when the gallery is outside the viewport
        if (rect.bottom < 0 || rect.top > viewportHeight) return;

        const progress =
          (viewportHeight - rect.top) / (viewportHeight + rect.height);

        items.forEach((item) => {
          const speed = Number(item.dataset.speed || 0);
          const movement = (progress - 0.5) * 100 * speed * 10;

          item.style.setProperty("--parallax-y", `${movement}px`);
        });
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);

    updateParallax();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  return (
    <section className="instagram-section">
      <div className="instagram-heading">
        <span className="instagram-eyebrow">A LITTLE LOOK INTO OUR WORLD</span>

        <h2>
          Sweet moments, <span>shared.</span>
        </h2>

        <p>
          A little sweetness from our kitchen to your feed.
          Follow our everyday baking stories.
        </p>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-handle"
        >
          @tanura.bakes ↗
        </a>
      </div>

      <div className="instagram-collage" ref={galleryRef}>
        {galleryImages.map((item) => (
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            key={item.id}
            className={item.className}
            data-speed={item.speed}
            aria-label="View Tanura on Instagram"
          >
            <img src={item.image} alt="Tanura bakery treats" />

            <div className="insta-hover">
              <span className="insta-icon">◎</span>
            </div>
          </a>
        ))}
      </div>

      <div className="instagram-bottom">
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          DISCOVER MORE ON INSTAGRAM <span>↗</span>
        </a>
      </div>
    </section>
  );
}

export default InstagramGallery;