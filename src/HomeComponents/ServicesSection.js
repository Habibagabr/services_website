import React from "react";
import { CreateComponent } from "../CommonComponent/ServicesFunction";
import '../App.css';
import { fetchServices } from "../Network/AxiosFunctions";
import { useEffect, useState } from "react";


export function ServicesSection() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices()
      .then((data) => setServices(data))
      .catch((err) => console.log("Failed to fetch data", err));
  }, []);

return (
  <div className="container servicesblock-container">
    <CreateComponent
      location="home"
      services={services}
      onEditClicked={() => {}}
      onDeleteClicked={() => {}}
    />
  </div>
);
}
