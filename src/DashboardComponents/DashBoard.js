import { TopNavBar } from "../CommonComponent/TopNavBar"
import { CreateComponent } from "../CommonComponent/ServicesFunction"
import React, { useState, useEffect } from "react";
import { PopupItem } from "./PopupItem"
import { getDataById, updateAndFetchAllServices, fetchServices } from "../Network/AxiosFunctions"
import axios from "axios";
import { DashBoardHeader } from "./DashBoardHeader";
import { Footer } from "../HomeComponents/Footer";


export function DashBoard() {
  const [showModalState, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [services, setServices] = useState([]);
  const [isAddMode, setIsAddMode] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");



  useEffect(() => {
    fetchServices()
      .then(data => setServices(data))
      .catch(err => console.error("Fetch failed", err));
  }, []);

  useEffect(() => {
    if (alertMessage) {
      const timer = setTimeout(() => {
        setAlertMessage(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [alertMessage]);


  const handleEditClick = (id) => {
    getDataById(id)
      .then((data) => {
        setSelectedService(data);
        setIsAddMode(false);
        setShowModal(true);
      })
      .catch((err) => console.log("Failed to get item by ID", err));
  };

  const handleDeleteClicked = async (id) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this service?");

    if (!isConfirmed) return; // User canceled

    try {
      // 1. Delete the item by ID
      await axios.delete(`https://68823a6d66a7eb81224de7d8.mockapi.io/Services_Table/${id}`);

      // 2. Fetch the updated list and update state
      const response = await axios.get("https://68823a6d66a7eb81224de7d8.mockapi.io/Services_Table");

      setServices(response.data);
      setShowModal(false);
      setSelectedService(null);
      setAlertMessage("Service deleted successfully!");
    } catch (error) {
      console.error("Failed to delete service:", error);
    }
  };

  const closeModal = () => {
    setSelectedService(null);
    setShowModal(false);
  };

  const onAddClicked = () => {
    const emptyService = {
      serviceTitle: "",
      serviceAim: "",
      titleColor: "#000000",
      titleBackGroundColor: "#ffffff",
      learnMoreLink: "",
      learnMoreColor: "#007bff",
      serviceImage: "",
      icon: "",
      servicesBackground: "#f8f9fa",
    };

    setSelectedService(emptyService);
    setShowModal(true);
    setIsAddMode(true);

  };

  const onUpdateClicked = async (id, updatedService) => {
    try {
      // 1. Update the item by ID
      await axios.put(
        `https://68823a6d66a7eb81224de7d8.mockapi.io/Services_Table/${id}`,
        updatedService
      );

      // 2. Get the updated list and update state
      const response = await axios.get("https://68823a6d66a7eb81224de7d8.mockapi.io//Services_Table")

      setServices(response.data);
      setShowModal(false);
      setSelectedService(null);
      setAlertMessage("Service Updated successfully!");

    } catch (error) {
      console.error("Failed to update service:", error);
    }
  };

  const onAddNewServiceClicked = (service) => {
    axios.post(
      "https://68823a6d66a7eb81224de7d8.mockapi.io/Services_Table",
      service
    )
      .then(() => {
        return axios.get("https://68823a6d66a7eb81224de7d8.mockapi.io/Services_Table");
      })
      .then((response) => {
        setServices(response.data);
        setShowModal(false);
        setSelectedService(null);
        setAlertMessage("Service Added successfully!");

      })
      .catch((error) => {
        console.error("Failed to add service:", error);
      });
  };

  return (
    <div className="container-fluid">
      <TopNavBar />
      <DashBoardHeader onAddClicked={onAddClicked} />
      {alertMessage && (
        <div
          className="alert alert-success position-fixed"
          role="alert"
          style={{
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            width: "fit-content",
          }}
        >
          <strong>Success!</strong> {alertMessage}
        </div>
      )}




      <div className="servicesblock-grid">
        <CreateComponent
          location={"dashboard"}
          services={services}
          onEditClicked={handleEditClick}
          onDeleteClicked={handleDeleteClicked}
        />
      </div>

      <PopupItem
        shown={showModalState}
        service={selectedService}
        onClose={closeModal}
        onUpdate={onUpdateClicked}
        onAdd={onAddNewServiceClicked}
        isAdd={isAddMode}

      />

      <Footer />

    </div>
  );
}
