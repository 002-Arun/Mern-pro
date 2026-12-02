
import { useState, useEffect } from "react";
import { menuItems } from "./data/menu";
import MenuCard from "./components/MenuCard";
import Cart from "./components/Cart";
import "./App.css";

const categories = ["All", ...new Set(menuItems.map(item => item.category))];

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  // Load cart from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("food-cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  // Save cart
  useEffect(() => {
    localStorage.setItem("food-cart", JSON.stringify(cart));
  }, [cart]);

  // Search and filter food
  const filtered = menuItems.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || item.category === category)
  );

  // Add food to cart
  function addItem(item) {
    const found = cart.find(x => x.id === item.id);

    if (found) {
      setCart(cart.map(x =>
        x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  }

  // Change quantity
  function changeQty(id, amount) {
    setCart(cart.map(x =>
      x.id === id ? { ...x, quantity: x.quantity + amount } : x
    ).filter(x => x.quantity > 0));
  }

  // Remove item
  function removeItem(id) {
    setCart(cart.filter(x => x.id !== id));
  }

  // Calculate bill
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const deliveryFee = cart.length ? (subtotal >= 499 ? 0 : 40) : 0;
  const total = subtotal + deliveryFee;

  // Place order
  function placeOrder(e) {
    e.preventDefault();

    if (!name.trim() || !address.trim()) {
      setMessage("Enter your name and address.");
      return;
    }

    if (cart.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    setMessage("Order placed successfully!");
    setCart([]);
    setName("");
    setAddress("");
  }

  return (
    <div className="app">

      <header className="topbar">
        <div>
          <span className="brand-mark">F</span>
          <strong>Food</strong>
        </div>
      </header>

      <main className="layout">

        <section className="catalog">
          <h1>Explore the menu</h1>

          <input
            className="search"
            placeholder="Search food..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="categories">
            {categories.map(c => (
              <button
                key={c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filtered.map(item => (
              <MenuCard key={item.id} item={item} onAdd={addItem} />
            ))}
          </div>

          {filtered.length === 0 && <p>No food found.</p>}
        </section>

        <section className="checkout-column">

          <Cart
            items={cart}
            onChangeQty={changeQty}
            onRemove={removeItem}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            total={total}
          />

          <form className="customer-form" onSubmit={placeOrder}>
            <h2>Delivery details</h2>

            <input
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
            />

            <textarea
              placeholder="Your address"
              value={address}
              onChange={e => setAddress(e.target.value)}
            />

            <button className="checkout" type="submit">
              Place Order
            </button>

            {message && <p>{message}</p>}
          </form>

        </section>
      </main>
    </div>
  );
}
