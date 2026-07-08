import React from "react";
import "../styles/Banner.css";

const Banner = () => {
  return (
    <div className="status-banner">
      <p>
        Currently closed! <span className="calendar-icon">📅</span> Opening <span className="highlight-date">1 September</span>. We are preparing everything for your ultimate enjoyment and next great adventure!
      </p>
    </div>
  );
};

export default Banner;
