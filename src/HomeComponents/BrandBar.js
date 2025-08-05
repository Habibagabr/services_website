import React from "react";
import '../App.css';

import company1 from "../images/company1.png";
import company2 from "../images/company2.png";
import company3 from "../images/company3.png";
import company4 from "../images/company4.png";
import company5 from "../images/company5.png";
import company6 from "../images/company6.png";

const companies = [company1, company2, company3, company4, company5, company6];

export function BrandBar() {
  return (
    <div className="container-fluid d-flex justify-content-spaceEvenly mt-3 brands-div">
      <ul className="nav justify-content-center ">
        {companies.map((logo, index) => (
          <li className="nav-item" key={index}>
            <img className="brand-logo" src={logo} alt={`company-${index}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
