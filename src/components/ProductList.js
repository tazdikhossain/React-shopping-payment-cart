// Modern

import React, { useState } from "react";
import { useCart } from "../CartContext";

const products = [
  { id: 1, name: "T-shirt", price: 20 },
  { id: 2, name: "Shoes", price: 50 },
  { id: 3, name: "Hat", price: 15 },
  { id: 4, name: "Socks", price: 5 },
];

export default function ProductList() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
        border: "1px solid #e0e0e0",
        marginBottom: "20px",
      }}
    >
      <h2 style={{ borderBottom: "2px solid #4a90e2", paddingBottom: "8px" }}>
        Products
      </h2>

      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          marginBottom: "15px",
          width: "100%",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "15px",
        }}
      />

      {filteredProducts.length === 0 ? (
        <p style={{ fontStyle: "italic", color: "#777", textAlign: "center" }}>
          No products found.
        </p>
      ) : (
        filteredProducts.map((p) => (
          <div
            key={p.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 0",
              borderBottom: "1px solid #eee",
              fontSize: "16px",
              color: "#333",
            }}
          >
            <span>{p.name} - ${p.price.toFixed(2)}</span>
            <button
              onClick={() => addToCart(p)}
              style={{
                padding: "6px 12px",
                backgroundColor: "#4a90e2",
                border: "none",
                borderRadius: "5px",
                color: "white",
                cursor: "pointer",
                fontWeight: "600",
                transition: "background-color 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#357ABD")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#4a90e2")
              }
            >
              Add to Cart
            </button>
          </div>
        ))
      )}
    </div>
  );
}



// Simple

// import React, { useState } from "react";
// import { useCart } from "../CartContext";

// const products = [
//   { id: 1, name: "T-shirt", price: 20 },
//   { id: 2, name: "Shoes", price: 50 },
//   { id: 3, name: "Hat", price: 15 },
//   { id: 4, name: "Socks", price: 5 },
// ];

// export default function ProductList() {
//   const { addToCart } = useCart();
//   const [searchQuery, setSearchQuery] = useState("");

//   const filteredProducts = products.filter((p) =>
//     p.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div>
//       <h2>Products</h2>
//       <input
//         type="text"
//         placeholder="Search products..."
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//         style={{ marginBottom: "10px", width: "100%", padding: "6px" }}
//       />
//       {filteredProducts.length === 0 ? (
//         <p>No products found.</p>
//       ) : (
//         filteredProducts.map((p) => (
//           <div key={p.id} style={{ marginBottom: "10px" }}>
//             {p.name} - ${p.price}
//             <button
//               style={{ marginLeft: "10px" }}
//               onClick={() => addToCart(p)}
//             >
//               Add to Cart
//             </button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }
