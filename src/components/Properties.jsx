import { useEffect, useState } from "react";
import api from "../api/api";
import Property from "./Property";

function Properties() {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    api.get("/properties")
      .then(res => {
        setProperties(res.data);
        setFilteredProperties(res.data);
      })
      .catch(err => console.log(err));
  }, []);

  // Filter properties by price
  useEffect(() => {
    let filtered = [...properties];
    
    if (minPrice !== "") {
      filtered = filtered.filter(p => p.price >= Number(minPrice));
    }
    
    if (maxPrice !== "") {
      filtered = filtered.filter(p => p.price <= Number(maxPrice));
    }
    
    setFilteredProperties(filtered);
  }, [minPrice, maxPrice, properties]);

  const handleReserve = (propertyId) => {
    // Find the property to update
    const propertyToUpdate = properties.find(p => p.id === propertyId);
    
    if (propertyToUpdate) {
      // Increment views by 1
      const updatedProperty = {
        ...propertyToUpdate,
        views: (propertyToUpdate.views || 0) + 1
      };
      
      // Update on the server
      api.patch(`/properties/${propertyId}`, { views: updatedProperty.views })
        .then(() => {
          // Update local state
          setProperties(properties.map(p => 
            p.id === propertyId ? updatedProperty : p
          ));
        })
        .catch(err => console.log(err));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Liste des propriétés</h2>
      
      {/* Search form */}
      <div style={{ 
        marginBottom: "20px", 
        padding: "15px", 
        backgroundColor: "#f5f5f5",
        borderRadius: "5px"
      }}>
        <h3>Filtre par prix</h3>
        <div style={{ display: "flex", gap: "10px" }}>
          <div>
            <label htmlFor="minPrice">Prix minimum: </label>
            <input
              id="minPrice"
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min"
              style={{ padding: "5px", marginLeft: "5px" }}
            />
          </div>
          <div>
            <label htmlFor="maxPrice">Prix maximum: </label>
            <input
              id="maxPrice"
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max"
              style={{ padding: "5px", marginLeft: "5px" }}
            />
          </div>
        </div>
      </div>

      {/* Properties list */}
      {filteredProperties.length > 0 ? (
        filteredProperties.map(property => (
          <Property 
            key={property.id} 
            property={property} 
            onReserve={handleReserve}
          />
        ))
      ) : (
        <p>Aucune propriété trouvée</p>
      )}
    </div>
  );
}

export default Properties;