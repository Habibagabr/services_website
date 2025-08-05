import React, { useState, useEffect } from "react";
import { ColorsTab } from "./ColorsTab";
import "../App.css";
import axios from "axios";
import learnmoreImage from "../images/LearnIcon.png";

export function PopupItem({ shown, onClose, service, onUpdate, isAdd, onAdd }) {
  const [newService, setNewService] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (service) {
      setNewService(service);
      setPreviewImage(service.serviceImage);
    }
  }, [service]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        const base64data = reader.result;
        setPreviewImage(base64data);
        setNewService({ ...newService, serviceImage: base64data });
      };
    }
  };

  if (!shown || !service || !newService) return null;

  return (
    <>
      {/* Bootstrap backdrop */}
      <div className="modal-backdrop fade show"></div>

      {/* Modal */}
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-lg bg-dark" style={{ borderRadius: "24px" }}>
          <div className="modal-content bg-dark" style={{ borderRadius: "24px" }}>
            {/* Header */}
            <div className="modal-header" 
            style={{color:"white" , fontSize:"24px"}}>
              {
                isAdd ? "Add new services" : "Edit service"
              }
              <button type="button" className="btn-close" onClick={onClose} style={{ backgroundColor: "white" }}>
              </button>

            </div>

            {/* Body */}
            <div className="modal-body">
              <div className="services-component" style={{ backgroundColor: newService?.servicesBackground, width: "100%" }}>
                <div className="left-div">
                  <div className="label-wrapper">
                    <input
                      className="label-line1"
                      value={newService?.serviceTitle || ""}
                      onChange={(e) =>
                        setNewService({
                          ...newService,
                          serviceTitle: e.target.value,
                        })
                      }
                      style={{
                        color: newService?.titleColor,
                        backgroundColor: newService?.titleBackGroundColor,
                      }}
                    />
                    <input
                      className="label-line2"
                      value={newService?.serviceAim || ""}
                      onChange={(e) =>
                        setNewService({
                          ...newService,
                          serviceAim: e.target.value,
                        })
                      }
                      style={{
                        color: newService?.titleColor,
                        backgroundColor: newService?.titleBackGroundColor,
                      }}
                    />
                  </div>

                  <div className="learn-more">
                    <img style={{ width: "32px", height: "32px" }} src={learnmoreImage} alt="Learn" />
                    <a
                      href={newService.learnMoreLink}
                      style={{
                        color: newService.learnMoreColor,
                        textDecoration: "none",
                      }}
                    >
                      Learn More
                    </a>
                  </div>
                </div>

                <div className="services-img position-relative text-center">
                  <label htmlFor="upload-image" style={{ cursor: "pointer" }}>
                    <img
                      src={previewImage}
                      alt="service visual"
                      style={{
                        width: "100%",
                        maxWidth: "250px",
                        height: "auto",
                        borderRadius: "8px",
                        objectFit: "cover",
                      }}
                    />
                    <div
                      className="overlay"
                      style={{
                        position: "absolute",
                        bottom: "0",
                        background: "rgba(0,0,0,0.5)",
                        color: "#fff",
                        width: "100%",
                        padding: "5px 0",
                        fontSize: "14px",
                      }}
                    >
                      Change Photo
                    </div>
                  </label>
                  <input
                    type="file"
                    id="upload-image"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handleImageChange}
                  />
                </div>
              </div>

              {/* Colors Section */}
              <div className="colorsDivcontainer w-100 p-3 d-flex bg-dark text-white">
                <ColorsTab
                  colorText="Background"
                  fieldName="servicesBackground"
                  onColorSelect={(field, color) =>
                    setNewService({ ...newService, [field]: color })
                  }
                />
                <ColorsTab
                  colorText="Text"
                  fieldName="titleColor"
                  onColorSelect={(field, color) =>
                    setNewService({ ...newService, [field]: color })
                  }
                />
                <ColorsTab
                  colorText="Text Background"
                  fieldName="titleBackGroundColor"
                  onColorSelect={(field, color) =>
                    setNewService({ ...newService, [field]: color })
                  }
                />
                <ColorsTab
                  colorText="Link Color"
                  fieldName="learnMoreColor"
                  onColorSelect={(field, color) =>
                    setNewService({ ...newService, [field]: color })
                  }
                />
              </div>

              {/* URL Input */}
              <div className="urlDiv my-3">
                <label htmlFor="urlInput" className="form-label text-white bg-dark">
                  Service URL:
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="urlInput"
                  value={newService?.learnMoreLink || ""}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      learnMoreLink: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              {isAdd ? (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    onAdd(newService);
                  }}
                >
                  Add
                </button>
              ) : (
                <button
                  className="btn btn-success"
                  onClick={() => {
                    onUpdate(newService.id, newService);
                  }}
                >
                  Save
                </button>
              )}

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
