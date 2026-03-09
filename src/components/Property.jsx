import { useNavigate } from "react-router-dom";
import usePropertyStore from "../store/propertyStore";

function Property({ property, onReserve }) {
  const navigate = useNavigate();

  const handleReserve = () => {
    onReserve(property.id);
    navigate("/reserve");
  };

  return (
    <div style={{ 
      border: "1px solid #ccc", 
      margin: "10px 0", 
      padding: "15px",
      borderRadius: "5px"
    }}>
      <h3>{property.name}</h3>
      <p><strong>Adresse:</strong> {property.address}</p>
      <p><strong>Prix:</strong> {property.price} DT</p>
      <p><strong>Nombre de Vue:</strong> {property.views || 0}</p>
      {property.available && (
        <button 
          onClick={handleReserve}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Réserver la propriété
        </button>
      )}
    </div>
  );
}

export default Property;