import './App.css';

function App({ name, brand, description, features, price, inStock, image }) {
  return (
    <div className="card-container">

      <span className={inStock ? "badge in" : "badge out"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>

      <img src={image} className="img" alt={name} />

      <h3>{name}</h3>
      <p className="brand">{brand}</p>
      <p>{description}</p>

      <h4 className="price">{price}</h4>

      <div className='btn'>
        <button className='primary'>Buy Now</button>
        <button className='primary outline'>Add to Cart</button>
      </div>

      <div className='skills'>
        <h6>Key Features</h6>
        <ul>
          {features?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

    </div>
  );
}

export default App;

// import { useState } from 'react'

// import './App.css'
// import img1 from "./assets/download.jpg"


// function App(props) {
  

//   return ( 
//     <>
//       <div className = "card-container">
//         <span className={props.online ? "pro online" : "pro offline"}>{props.online ? "ONLINE":"OFFLINE"}</span>
//         <img src = {img1}  className="img" alt = "image"/>
//         <h3>{props.name}</h3>
//         <h3>{props.city}</h3>
//         <p>{props.description}</p>
//         <div className='btn'>
//           <button className='primary'>Message</button>
//           <button className='primary outline'>Following</button>
//         </div>
//         <div className='skills'>
//           <h6>Skills</h6>
//           <ul>{props.skills.map((skill, index)=> (
//             <li key ={index}>{skill}</li>
//           ))}
            
//           </ul>
//         </div>
//       </div>
//     </>
//   )
// }

// export default App
