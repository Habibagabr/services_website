import React from "react";
import '../App.css';
import bin from "../images/bin.png"
import edit from "../images/edit.png"
import LearnIcon from "../images/LearnIcon.png"

export function ServicesComponent({
  serviceTitle,
  serviceAim,
  titleColor,
  titleBackGroundColor,
  icon = { LearnIcon },
  learnMoreLink,
  learnMoreColor,
  serviceImage,
  servicesBackground,
  servicesLocation = "home",
  onEditClicked,
  onDeleteClicked
}) {
  return (
    <div className="services-component" style={{ backgroundColor: servicesBackground }}>
      <div className="left-div">
        <div className="label-wrapper">
          <h3 className="label-line1" style={{ color: titleColor, backgroundColor: titleBackGroundColor }}>
            {serviceTitle}
          </h3>
          <h3 className="label-line2" style={{ color: titleColor, backgroundColor: titleBackGroundColor }}>
            {serviceAim}
          </h3>
        </div>

        <div className="learn-more">
          <img style={{ width: "32px", height: "32px" }} src={icon} alt="Learn" />
          <a href={learnMoreLink} style={{ color: learnMoreColor, textDecoration: "none" }}>
            Learn More
          </a>
        </div>
      </div>

      <div className="services-img ">
        {serviceImage ? (
          <img src={serviceImage} alt="Service" />
        ) : null}

        {servicesLocation === "dashboard" && (
          <div
            className="dashboard-buttons d-flex flex-wrap justify-content-end align-items-center  "
            style={{
              width: "90%",
              paddingTop: "1rem",
              gap: "0.5rem",
            }}
          >
            <img src={edit} style={{ width: "32px", height: "32px" }}
              onClick={onEditClicked}>
            </img>
            <img style={{ width: "32px", height: "32px" }}
              src={bin}
              onClick={onDeleteClicked}


            >
            </img>
          </div>
        )}
      </div>
    </div>
  );
}
