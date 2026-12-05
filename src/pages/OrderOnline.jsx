import { useState } from "react";
import { menuItems } from "./Menu";
import { Trash2 } from "lucide-react";
function OrderOnline() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }

  console.log("total is" + total);
  let filteredItems = menuItems.filter((item) => item.category === category);
  if (category === "All") {
    filteredItems = menuItems;
  }
  return (
    <>
      <h1>Order Online</h1>
      <p className="order-description">
        Your favorite Mediterranean dishes, wherever you are.
      </p>

      <div className="select-category">
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Appetizers")}>Appetizers</button>
        <button onClick={() => setCategory("Salads")}>Salads</button>
        <button onClick={() => setCategory("Main Courses")}>
          Main Courses
        </button>
        <button onClick={() => setCategory("Desserts")}>Desserts</button>
        <button onClick={() => setCategory("Drinks")}>Drinks</button>
      </div>
      {filteredItems.map((item) => (
        <div className="order-items" key={item.id}>
          <h3>{item.name}</h3>
          <p>${item.price}</p>

          <button onClick={() => setCart([...cart, item])} className="orderBtn">
            Add to Order
          </button>
        </div>
      ))}

      <div className="cart-section">
        <h2 className="cart-items">Your Order</h2>

        {cart.map((item, index) => (
          <div className="cart-items" key={index}>
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <button
              aria-label="Remove item"
              onClick={() => setCart(cart.filter((dish, i) => i !== index))}
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        <hr />

        <p>Items in cart: {cart.length}</p>
        <p>Total: ${total.toFixed(2)}</p>
      </div>
    </>
  );
}

export default OrderOnline;
