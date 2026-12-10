import { menuItems } from "./Menu";
import { Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
function OrderOnline() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  const [showOrderConfirmation, setOrderConfirmation] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  function calcTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
      total += cart[i].price * cart[i].quantity;
    }
    return total;
  }

  function addToCart(item) {
    let existingItem = cart.find((dish) => dish.id === item.id);

    if (existingItem) {
      let newCart = cart.map((dish) => {
        if (dish.id === item.id) {
          return { ...dish, quantity: dish.quantity + 1 };
        }

        return dish;
      });

      setCart(newCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  }

  function removeItem(index) {
    setCart(cart.filter((dish, i) => i !== index));
  }

  function countItems() {
    let count = 0;

    for (let i = 0; i < cart.length; i++) {
      count += cart[i].quantity;
    }

    return count;
  }
  //open the order confirmation popup
  function placeOrder() {
    setOrderConfirmation(true);
  }

  //confirm the order
  function confirmOrder() {
    setCart([]); // empty the cart
    setOrderConfirmation(false); // close the popup
    setOrderSuccess(true);
  }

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

          <button onClick={() => addToCart(item)} className="orderBtn">
            Add to Order
          </button>
        </div>
      ))}

      <div className="cart-section">
        <h2 className="cart-items">Your Order</h2>

        {cart.map((item, index) => (
          <div className="cart-items" key={index}>
            <h3>
              {item.name} × {item.quantity}
            </h3>
            <p>${item.price}</p>
            <button aria-label="Remove item" onClick={() => removeItem(index)}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        <hr />

        <p>Items in cart: {countItems()}</p>
        <p>Total: ${calcTotal().toFixed(2)}</p>
        <button
          className="placeOrder"
          onClick={placeOrder}
          disabled={cart.length === 0}
        >
          Place Order
        </button>
        {orderSuccess && (
          <p className="order-success">
            Your order has been placed successfully!
          </p>
        )}
      </div>

      {showOrderConfirmation && (
        <div className="order-modal">
          <h2>Confirm your order</h2>
          <p>Are you sure you want to place your order?</p>


          <button className="confirm" onClick={confirmOrder}>Confirm Order</button>
          <button className="cancel" onClick={() => setOrderConfirmation(false)}>Cancel</button>
         
        </div>
      )}
    </>
  );
}

export default OrderOnline;
