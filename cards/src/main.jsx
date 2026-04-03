import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import laptopImg from "./assets/lap.jpg";
import mobileImg from "./assets/ph.webp";
import monitorImg from "./assets/mon.jpg";

const productData = [
  {
    name: "HP Victus Laptop",
    brand: "HP",
    description: "High-performance gaming laptop designed for smooth multitasking and immersive gaming experience.",
    features: ["16GB RAM", "512GB SSD", "RTX Graphics", "15.6-inch Display"],
    price: "₹75,000",
    inStock: true,
    image: laptopImg
  },
  {
    name: "Oppo K13",
    brand: "Oppo",
    description: "Stylish smartphone with powerful performance and long-lasting battery life.",
    features: ["8GB RAM", "128GB Storage", "64MP Camera", "5G Support"],
    price: "₹18,999",
    inStock: true,
    image: mobileImg
  },
  {
    
  name: "MarQ 24-inch Monitor",
  brand: "MarQ by Flipkart",
  description: "Affordable full HD monitor with sleek design, ideal for office work and everyday use.",
  features: ["24-inch Display", "Full HD 1080p", "LED Panel", "HDMI & VGA"],
  price: "₹7,999",
  inStock: false,
  image: monitorImg

  }
];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
      {productData.map((product, index) => (
        <App
          key={index}
          name={product.name}
          brand={product.brand}
          description={product.description}
          features={product.features}
          price={product.price}
          inStock={product.inStock}
          image={product.image}
        />
      ))}
    </>
  </StrictMode>
);





















// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import './index.css';
// import App from './App.jsx';

// const userData = [
//   {
//     name: "suganya",
//     city: "Madurai",
//     description: "software Developer",
//     skills: ["UI / UX", "HTML", "CSS", "javascript", "PYTHON", "C", "Java", "react", "node"],
//     online: true,
//     profile: "./assets/download.jpg"
//   },
//   {
//     name: "Rashmika",
//     city: "new york",
//     description: "software Developer",
//     skills: ["UI / UX", "HTML", "CSS", "javascript", "PYTHON", "C", "Java", "react", "node"],
//     online: false,
//     profile: "./assets/download.jpg"
//   },
//   {
//     name: "Vijay",
//     city: "new york",
//     description: "software Developer",
//     skills: ["UI / UX", "HTML", "CSS", "javascript", "PYTHON", "C", "Java", "react", "node"],
//     online: true,
//     profile: "./assets/download.jpg"
//   }
// ];

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <>
//       {userData.map((user, index) => (
//         <App
//           key={index}
//           name={user.name}
//           city={user.city}
//           description={user.description}
//           online={user.online}
//           profile={user.profile}
//           skills={user.skills}
//         />
//       ))}
//     </>
//   </StrictMode>
// );