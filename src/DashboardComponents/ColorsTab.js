// ColorsTab.js
export function ColorsTab({ colorText, fieldName, onColorSelect }) {
  const colors = ["#191A23", "#B9FF66", "#F3F3F3"];

  return (
    <div className="background-colors w-100">
      <h6 className="mb-2">{colorText}:</h6>
      <div className="d-flex gap-2 flex-wrap">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            className="btn"
            onClick={() => onColorSelect(fieldName, color)}
            style={{
              backgroundColor: color,
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              border: "1px solid #000",
            }}
          />
        ))}
      </div>
    </div>
  );
}
