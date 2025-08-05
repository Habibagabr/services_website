import "../App.css";
import Freeproposal from "../images/freeproposal.png";

export function FreeProposal() {
  return (
    <div className="freeproposal d-flex justify-content-center align-items-center w-100">
      <div className="freePropcontainer">
        <div className="freePropcontainer_left_div">
          <h3>Let’s make things happen</h3>
          <p>
            Contact us today to learn more about how our digital marketing
            services can help your business grow and succeed online.
          </p>
          <button type="button" className="btn btn-dark hero-left-btn hero-left-comp">
            Get your free proposal
          </button>
        </div>
        <img src={Freeproposal} className="d-none d-lg-flex" alt="Decorative graphic" />
      </div>
    </div>
  );
}
