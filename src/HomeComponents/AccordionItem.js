import plusIcon from "../images/Plus icon (1).png";
import minusIcon from "../images/minus icon.png";

export function Accordion({ number, title, content, isOpen, onToggle }) {
  return (
    <div
      className="accordion-item"
      style={{
        borderRadius: "45px",
        backgroundColor: isOpen ? "#b9ff66" : "white",
        marginBottom: "25px",
      }}
    >
      <h2 className="accordion-header">
        <button
          className="accordion-button custom-icon"
          style={{
            border: "none",
            borderRadius:"0",
            boxShadow: "none",
            backgroundColor: isOpen ? "#b9ff66" : "white",
            color: "black",
          }}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
        >
          <div className="d-flex justify-content-between align-items-center w-100">
            <div className="d-flex align-items-center gap-4">
              <p className="number m-0">{number}</p>
              <h4 className="title m-0">{title}</h4>
            </div>
            <img
              src={isOpen ? minusIcon : plusIcon}
              alt="toggle icon"
              style={{ width: "40px", height: "40px" }}
            />
          </div>
        </button>
      </h2>

      {isOpen && (
        <div className="accordion-collapse show">
          <div
            className="accordion-body text-black"
            style={{ backgroundColor: isOpen ? "#b9ff66" : "white" }}
          >
            <div
              style={{
                backgroundColor: "black",
                height: "0.5px",
                width: "100%",
              }}
            ></div>
            <p className="mt-4">{content}</p>
          </div>
        </div>
      )}
    </div>
  );
}
