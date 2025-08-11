// Modern

import React from "react";
import { CartProvider } from "./CartContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  return (
    <CartProvider>
      <div
        style={{
          padding: "30px",
          maxWidth: "450px",
          margin: "40px auto",
          backgroundColor: "#f9fafe",
          borderRadius: "12px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#333", marginBottom: "30px" }}>
          Shopping Cart Demo
        </h1>
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
  );
}



// Simple

// import React from "react";
// import { CartProvider } from "./CartContext";
// import ProductList from "./components/ProductList";
// import Cart from "./components/Cart";

// export default function App() {
//   return (
//     <CartProvider>
//       <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
//         <h1>Shopping Cart Demo</h1>
//         <ProductList />
//         <Cart />
//       </div>
//     </CartProvider>
//   );
// }


// // src/App.js
// import React from "react";
// import { CartProvider, useCart } from "./CartContext";

// const products = [
//   { id: 1, name: "T-shirt", price: 20 },
//   { id: 2, name: "Shoes", price: 50 },
// ];

// function ProductList() {
//   const { addToCart } = useCart();

//   return (
//     <div>
//       <h2>Products</h2>
//       {products.map((p) => (
//         <div key={p.id} style={{ marginBottom: "10px" }}>
//           {p.name} - ${p.price}
//           <button style={{ marginLeft: "10px" }} onClick={() => addToCart(p)}>
//             Add to Cart
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// function Cart() {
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

// export default function App() {
//   return (
//     <CartProvider>
//       <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
//         <h1>Shopping Cart Demo</h1>
//         <ProductList />
//         <Cart />
//       </div>
//     </CartProvider>
//   );
// }



// Default

// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
