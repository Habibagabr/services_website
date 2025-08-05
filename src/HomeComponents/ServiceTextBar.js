import React from "react";
import "../App.css";

export function ServicesTextBar({ title, paragraph , maxwidth=510 }) {
  return (
    <div className="services-container m-5">
      <span className="service-title ">{title}</span>
      <p className="service-description" style={{ maxWidth: maxwidth }}
>
        {paragraph}   
           </p>
    </div>
  );
}
