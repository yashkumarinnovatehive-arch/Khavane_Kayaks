import { useEffect, useState } from "react";
import "../styles/Gallery.css";

import img1 from "../assets/images/gallery1.jpg";
import img2 from "../assets/images/gallery2.jpg";
import img3 from "../assets/images/gallery3.jpg";
import img4 from "../assets/images/gallery4.jpg";
import img5 from "../assets/images/gallery5.jpg";
import img6 from "../assets/images/gallery6.jpg";
import img7 from "../assets/images/gallery7.jpg";
import img8 from "../assets/images/gallery8.jpg";
import img9 from "../assets/images/gallery9.jpg";
import img10 from "../assets/images/gallery10.jpg";
import img11 from "../assets/images/gallery11.jpg";
import img12 from "../assets/images/gallery12.jpg";
import img13 from "../assets/images/gallery13.jpg";
import img14 from "../assets/images/gallery14.jpg";
import img15 from "../assets/images/gallery15.jpg";
import img16 from "../assets/images/gallery16.jpg";
import img17 from "../assets/images/gallery17.jpg";

const mainImages = [img1, img2, img3, img4];
const extraImages = [img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17];

// Combine every single image into one master list for the mobile loop
const mobileLoop = [...mainImages, ...extraImages];

export default function Gallery() {
  const [viewer, setViewer] = useState(null);
  const [showMore, setShowMore] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
  const [currentIndex, setCurrentIndex] = useState(0);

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
      setCurrentIndex((prev) => (prev + 1) % mobileLoop.length);
    }
    if (isRightSwipe) {
      setCurrentIndex((prev) => (prev === 0 ? mobileLoop.length - 1 : prev - 1));
    }
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    window.addEventListener("resize", handleResize);

    let interval;
    if (isMobile) {
      // This will now loop through all 17 images
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % mobileLoop.length);
      }, 5000);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      if (interval) clearInterval(interval);
    };
  }, [isMobile]);

  return (
    <section className="clinic-gallery" id="gallery">
      <div className="gallery-wrapper">
        
        {/* MOBILE VIEW: Show ONE image from the 17-image loop */}
        {isMobile ? (
          <div 
            className="gallery-grid is-mobile-slider"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className="g-item" onClick={() => setViewer(mobileLoop[currentIndex])}>
              {/* Use the index as part of the key to trigger the animation every swap */}
              <img 
                key={currentIndex} 
                src={mobileLoop[currentIndex]} 
                alt="Gallery Loop" 
                className="slide-animation" 
              />
              <div className="overlay"><span>View {currentIndex + 1} / 17</span></div>
            </div>
          </div>
        ) : (
          /* DESKTOP VIEW: Keep your original 4-image grid */
          <div className="gallery-grid">
            {mainImages.map((img, i) => (
              <div key={i} className="g-item" onClick={() => setViewer(img)}>
                <img src={img} alt="" />
                <div className="overlay"><span>View</span></div>
              </div>
            ))}
          </div>
        )}

        <div className="gallery-content">
          <span className="gallery-label">Our Gallery</span>
          <h2>Glimpse<br />of our Tours</h2>

          {/* Hide button on mobile since we are already looping through all photos */}
          {!isMobile && (
            <button className="gallery-btn" onClick={() => setShowMore(!showMore)}>
              {showMore ? "Hide Photos ↑" : "Explore More →"}
            </button>
          )}

          {!isMobile && (
            <div className="side-image" onClick={() => setViewer(img5)}>
              <img src={img5} alt="" />
              <div className="overlay"><span>Discover</span></div>
            </div>
          )}
        </div>
      </div>

      {/* Desktop Only Extra Photos */}
      {(showMore && !isMobile) && (
        <div className="horizontal-gallery">
          {extraImages.map((img, i) => (
            <div key={i} className="horizontal-card" onClick={() => setViewer(img)}>
              <img src={img} alt="" />
            </div>
          ))}
        </div>
      )}

      {viewer && (
        <div className="gallery-viewer" onClick={() => setViewer(null)}>
          <span className="close">×</span>
          <img src={viewer} alt="" />
        </div>
      )}
    </section>
  );
}
