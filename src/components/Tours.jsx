import { useEffect, useState } from "react";
import tourImg1 from "../assets/images/Tours_img1.jpg";
import tourImg2 from "../assets/images/Tours_img2.png";
import tourImg3 from "../assets/images/gallery2.jpg";
import tourImg4 from "../assets/images/Tours_img4.jpg";

const Tours = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const tourCards = [
    {
      img: tourImg1,
      alt: "Mangrove kayaking",
      title: "Hidden Mangrove Routes",
      description: "Paddle through calm waterways surrounded by lush mangroves, offering a peaceful and scenic kayaking experience.",
      revealClass: "reveal-left",
    },
    {
      img: tourImg2,
      alt: "Safety gear",
      title: "Safety First",
      description: "Certified guides, quality equipment, and clear safety briefings before every trip ensure a relaxed and secure experience.",
      revealClass: "reveal-right",
    },
    {
      img: tourImg3,
      alt: "Sunset kayaking",
      title: "For All Skill Levels",
      description: "Whether it's your first paddle or you kayak often, our tours are paced to suit beginners and experienced paddlers alike.",
      revealClass: "reveal-left",
    },
    {
      img: tourImg4,
      alt: "Group kayaking",
      title: "Groups & Families",
      description: "Perfect for families, friends, and small groups with custom options for outings, schools, and team experiences.",
      revealClass: "reveal-right",
    },
  ];

  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      setCurrentSlide((prev) => (prev === tourCards.length - 1 ? 0 : prev + 1));
    }
    if (isRightSwipe) {
      setCurrentSlide((prev) => (prev === 0 ? tourCards.length - 1 : prev - 1));
    }
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    
    // Intersection Observer for animations
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="tours-section" id="tours">
      <div className="tours-header reveal reveal-up">
        <h2>Our Kayaking Tours</h2>
        <p>
          Thoughtfully designed experiences that balance adventure, safety,
          and the quiet beauty of Khavane backwaters.
        </p>
      </div>

      {/* Grid Container: Only applies 'is-mobile-slider' class on mobile */}
      <div 
        className={`tours-grid ${isMobile ? "is-mobile-slider" : ""}`}
        onTouchStart={isMobile ? onTouchStart : undefined}
        onTouchMove={isMobile ? onTouchMove : undefined}
        onTouchEnd={isMobile ? onTouchEnd : undefined}
      >
        {tourCards.map((card, index) => (
          <div
            key={card.title}
            className={`tour-card reveal ${card.revealClass} ${
              isMobile && index === currentSlide ? "mobile-visible" : isMobile ? "mobile-hidden" : ""
            }`}
          >
            <div className="tour-icon">
              <img src={card.img} alt={card.alt} />
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>

      {/* Dot Navigation: Only visible on mobile */}
      {isMobile && (
        <div className="mobile-dots">
          {tourCards.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentSlide ? "active-dot" : ""}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Tours;
