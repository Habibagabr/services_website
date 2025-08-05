import React, { useEffect, useState } from "react";
import { ServicesComponent } from "../CommonComponent/ServicesComponent";
import learnmoreImage from "../images/LearnIcon.png"


export function CreateComponent({ location, onEditClicked, onDeleteClicked, services = [] }) {
  return (
    <div className="row">
      {services.length > 0 ? (
        services.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 mb-4">
            <ServicesComponent
              serviceTitle={item.serviceTitle}
              serviceAim={item.serviceAim}
              titleColor={item.titleColor}
              titleBackGroundColor={item.titleBackGroundColor}
              icon={learnmoreImage}
              learnMoreLink={item.learnMoreLink}
              learnMoreColor={item.learnMoreColor}
              serviceImage={item.serviceImage}
              servicesBackground={item.servicesBackground}
              servicesLocation={location}
              onEditClicked={() => onEditClicked(item.id)}
              onDeleteClicked={() => onDeleteClicked(item.id)}
            />
          </div>
        ))
      ) : (
        <p className="text-white">No services to display.</p>
      )}
    </div>
  );
}
