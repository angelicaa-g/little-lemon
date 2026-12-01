import { useState } from "react";
import { menuItems } from "./Menu";
function OrderOnline() {
  const [category, setCategory] = useState("All");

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
       <p>{category}</p>
    </>
  );
}

export default OrderOnline;
