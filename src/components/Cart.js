// with print option

import React from "react";
import { useCart } from "../CartContext";

export default function Cart() {
  const { cart, setCart } = useCart();

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const checkout = () => {
    alert("Simulating payment processing...");
    setTimeout(() => {
      alert("Payment successful! Thank you for your purchase.");
      setCart([]);
    }, 1500);
  };

  // Print cart info
  const printCart = () => {
    let printContent = `Shopping Cart\n\n`;
    cart.forEach(item => {
      printContent += `${item.name} x ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    printContent += `\nSubtotal: $${subtotal.toFixed(2)}`;
    const printWindow = window.open("", "", "width=600,height=400");
    printWindow.document.write(`<pre>${printContent}</pre>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
        border: "1px solid #e0e0e0",
      }}
    >
      <h2 style={{ borderBottom: "2px solid #4a90e2", paddingBottom: "8px" }}>
        Cart
      </h2>

      {cart.length === 0 ? (
        <p style={{ fontStyle: "italic", color: "#777", textAlign: "center" }}>
          Your cart is empty.
        </p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 0",
                borderBottom: "1px solid #eee",
                fontSize: "16px",
                fontWeight: "500",
                color: "#333",
              }}
            >
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
              <button
                onClick={() => removeItem(item.id)}
                style={{
                  marginLeft: "15px",
                  backgroundColor: "#ff4d4f",
                  border: "none",
                  color: "white",
                  borderRadius: "4px",
                  padding: "4px 8px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <div
            style={{
              textAlign: "right",
              marginTop: "15px",
              fontWeight: "700",
              fontSize: "18px",
              color: "#222",
            }}
          >
            Subtotal: ${subtotal.toFixed(2)}
          </div>

          <button
            onClick={checkout}
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              fontWeight: "600",
              color: "#fff",
              backgroundColor: "#4a90e2",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#357ABD")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4a90e2")}
          >
            Checkout
          </button>

          <button
            onClick={printCart}
            style={{
              marginTop: "10px",
              width: "100%",
              padding: "10px",
              fontSize: "14px",
              fontWeight: "600",
              color: "#4a90e2",
              backgroundColor: "transparent",
              border: "2px solid #4a90e2",
              borderRadius: "6px",
              cursor: "pointer",
              transition: "background-color 0.3s ease, color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#4a90e2";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#4a90e2";
            }}
          >
            Print Cart
          </button>
        </>
      )}
    </div>
  );
}


// // Modern

// import React from "react";
// import { useCart } from "../CartContext";

// export default function Cart() {
//   const { cart, setCart } = useCart();

//   const checkout = () => {
//     alert("Simulating payment processing...");
//     setTimeout(() => {
//       alert("Payment successful! Thank you for your purchase.");
//       setCart([]);
//     }, 1500);
//   };

//   return (
//     <div
//       style={{
//         marginTop: "20px",
//         padding: "20px",
//         borderRadius: "8px",
//         boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//         backgroundColor: "#fff",
//         border: "1px solid #e0e0e0",
//       }}
//     >
//       <h2 style={{ borderBottom: "2px solid #4a90e2", paddingBottom: "8px" }}>
//         Cart
//       </h2>

//       {cart.length === 0 ? (
//         <p style={{ fontStyle: "italic", color: "#777", textAlign: "center" }}>
//           Your cart is empty.
//         </p>
//       ) : (
//         <>
//           {cart.map((item) => (
//             <div
//               key={item.id}
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 padding: "10px 0",
//                 borderBottom: "1px solid #eee",
//                 fontSize: "16px",
//                 fontWeight: "500",
//                 color: "#333",
//               }}
//             >
//               <span>
//                 {item.name} x {item.quantity}
//               </span>
//               <span>${(item.price * item.quantity).toFixed(2)}</span>
//             </div>
//           ))}

//           <button
//             onClick={checkout}
//             style={{
//               marginTop: "20px",
//               width: "100%",
//               padding: "12px",
//               fontSize: "16px",
//               fontWeight: "600",
//               color: "#fff",
//               backgroundColor: "#4a90e2",
//               border: "none",
//               borderRadius: "6px",
//               cursor: "pointer",
//               transition: "background-color 0.3s ease",
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#357ABD")}
//             onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#4a90e2")}
//           >
//             Checkout
//           </button>
//         </>
//       )}
//     </div>
//   );
// }




// Simple

// import React from "react";
// import { useCart } from "../CartContext";

// export default function Cart() {
//   const { cart, setCart } = useCart();

//   const checkout = () => {
//     alert("Simulating payment processing...");
//     setTimeout(() => {
//       alert("Payment successful! Thank you for your purchase.");
//       setCart([]);
//     }, 1500);
//   };

//   return (
//     <div style={{ marginTop: "20px" }}>
//       <h2>Cart</h2>
//       {cart.length === 0 && <p>Your cart is empty.</p>}
//       {cart.map((item) => (
//         <div key={item.id}>
//           {item.name} x {item.quantity} = ${item.price * item.quantity}
//         </div>
//       ))}
//       {cart.length > 0 && (
//         <button style={{ marginTop: "10px" }} onClick={checkout}>
//           Checkout
//         </button>
//       )}
//     </div>
//   );
// }
