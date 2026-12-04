import { useState } from "react";
import { menuItems } from "./Menu";
function OrderOnline() {
  const [category, setCategory] = useState("All")
  const [cart, setCart] = useState([]);


  let filteredItems = menuItems.filter((item) => item.category === category)
  if (category === "All") {
    filteredItems = menuItems;;
  }
  return (
    <>
      <h1>Order Online</h1>
      <p className="order-description">
        Your favorite Mediterranean dishes, wherever you are.
      </p>

      <div className="select-category">
        <button  onClick={() => setCategory("All")}>All</button>
        <button  onClick={() => setCategory("Appetizers")}  >Appetizers</button>
        <button  onClick={() => setCategory("Salads")}>Salads</button>
        <button  onClick={() => setCategory("Main Courses")}>Main Courses</button>
        <button  onClick={() => setCategory("Desserts")}>Desserts</button>
        <button  onClick={() => setCategory("Drinks")}>Drinks</button>

       
      </div>
       {filteredItems.map((item) => (
         <div className="order-items" key={item.id}>
              <h3>{item.name}</h3>
              <p>${item.price}</p>
             

              <button onClick={() => setCart([...cart, item])} className="orderBtn">Add to Order</button>
            </div>
         ))}
          <p>Items in cart: {cart.length}</p>
       
    </>
  );
}

export default OrderOnline;
