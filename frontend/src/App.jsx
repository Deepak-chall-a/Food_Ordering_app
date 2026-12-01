import React, { useEffect, useMemo, useState } from "react";
import { ShoppingBag, Plus, Minus, Trash2, MapPin, Clock, Utensils, CheckCircle2, X } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const money = (value) => `₹${Number(value).toFixed(0)}`;

export default function App() {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ customerName: "", phone: "", address: "" });
  const [message, setMessage] = useState("");
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    fetch(`${API}/menu`)
      .then((r) => { if (!r.ok) throw new Error("Menu request failed"); return r.json(); })
      .then((data) => setMenu(data.items || []))
      .catch(() => setMessage("Could not connect to the menu API. Check that the backend is running and VITE_API_URL is correct."))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => ["All", ...new Set(menu.map((item) => item.category))], [menu]);
  const visibleMenu = category === "All" ? menu : menu.filter((item) => item.category === category);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const add = (item) => setCart((current) => {
    const found = current.find((x) => x._id === item._id);
    return found ? current.map((x) => x._id === item._id ? { ...x, quantity: x.quantity + 1 } : x)
      : [...current, { ...item, quantity: 1 }];
  });
  const changeQty = (id, amount) => setCart((current) => current
    .map((item) => item._id === id ? { ...item, quantity: item.quantity + amount } : item)
    .filter((item) => item.quantity > 0));

  const placeOrder = async (event) => {
    event.preventDefault();
    setPlacing(true);
    setMessage("");
    try {
      const response = await fetch(`${API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: cart.map(({ _id, name, price, quantity }) => ({ menuItemId: _id, name, price, quantity }))
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Order failed");
      setMessage(`Order placed! Your order number is ${data.order._id.slice(-6).toUpperCase()}.`);
      setCart([]);
      setForm({ customerName: "", phone: "", address: "" });
      setCheckout(false);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon">🍽️</span><span>Crave<span className="brand-accent">Cart</span></span></a>
        <nav><a href="#menu">Explore menu</a><a href="#why">Why CraveCart?</a></nav>
        <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={18} /> Cart <span>{count}</span></button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot"></span> FRESHLY MADE, JUST FOR YOU</span>
            <h1>Good food.<br /><em>Good mood.</em></h1>
            <p>From your favourite comfort food to exciting new bites — delicious moments are just a few clicks away.</p>
            <a className="primary-link" href="#menu">Explore our menu <span>→</span></a>
            <div className="hero-meta"><span><Clock size={15} /> Quick & easy ordering</span><span><MapPin size={15} /> Delivered to your door</span></div>
          </div>
          <div className="hero-art"><div className="hero-circle"></div><div className="hero-food">🍕</div><div className="floating-tag tag-one">Made with ❤️</div><div className="floating-tag tag-two">Fresh & tasty</div><div className="hero-spark">✳</div></div>
        </section>

        {message && <div className="notice" role="status">{message}<button onClick={() => setMessage("")} aria-label="Dismiss"><X size={16}/></button></div>}

        <section className="menu-section" id="menu">
          <div className="section-heading"><div><span className="eyebrow">WHAT ARE YOU CRAVING?</span><h2>Explore our menu<span>.</span></h2></div><p>Simple ingredients. Big flavours.</p></div>
          <div className="filters">{categories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div>
          {loading ? <div className="empty-state">Loading delicious things...</div> : visibleMenu.length === 0 ? <div className="empty-state">No menu items found.</div> :
            <div className="food-grid">{visibleMenu.map((item) => <article className="food-card" key={item._id}>
              <div className="food-image"><span>{item.emoji || "🍽️"}</span><span className="veg-tag"><i className={item.isVeg ? "veg-dot" : "nonveg-dot"}></i>{item.isVeg ? "Veg" : "Non-veg"}</span></div>
              <div className="food-info"><div><h3>{item.name}</h3><p>{item.description}</p></div><div className="food-bottom"><strong>{money(item.price)}</strong><button className="add-button" onClick={() => add(item)}><Plus size={16}/> Add</button></div></div>
            </article>)}</div>}
        </section>

        <section className="why-section" id="why"><div className="why-icon"><Utensils size={25}/></div><div><span className="eyebrow">A LITTLE MORE TO LOVE</span><h2>Your cravings, our commitment.</h2><p>Easy ordering, a menu full of favourites, and a smooth experience from browsing to checkout.</p></div><div className="why-stat"><strong>100%</strong><span>Made for food lovers</span></div></section>
      </main>

      <footer><a className="brand" href="#"><span className="brand-icon">🍽️</span><span>Crave<span className="brand-accent">Cart</span></span></a><span>Made with ❤️ for hungry people.</span><span>© {new Date().getFullYear()} CraveCart</span></footer>

      {cartOpen && <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}>
        <aside className="cart-panel">
          <div className="panel-heading"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your cart <span>({count})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)}><X/></button></div>
          {cart.length === 0 ? <div className="cart-empty"><span>🛍️</span><h3>Your cart is waiting</h3><p>Add something delicious from our menu.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Explore menu</button></div> :
            <>
              <div className="cart-items">{cart.map((item) => <div className="cart-item" key={item._id}><div className="cart-emoji">{item.emoji}</div><div className="cart-item-info"><strong>{item.name}</strong><span>{money(item.price)}</span><div className="quantity"><button onClick={() => changeQty(item._id, -1)}><Minus size={13}/></button><span>{item.quantity}</span><button onClick={() => changeQty(item._id, 1)}><Plus size={13}/></button></div></div><button className="remove-button" onClick={() => setCart((c) => c.filter((x) => x._id !== item._id))}><Trash2 size={16}/></button></div>)}</div>
              <div className="cart-summary"><div><span>Subtotal</span><strong>{money(total)}</strong></div><div><span>Delivery</span><strong>Free</strong></div><div className="grand-total"><span>Total</span><strong>{money(total)}</strong></div><button className="primary-button full" onClick={() => { setCheckout(true); setCartOpen(false); }}>Continue to checkout</button></div>
            </>}
        </aside>
      </div>}

      {checkout && <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setCheckout(false); }}><section className="checkout-panel">
        <div className="panel-heading"><div><span className="eyebrow">ALMOST THERE</span><h2>Delivery details</h2></div><button className="icon-button" onClick={() => setCheckout(false)}><X/></button></div>
        <form onSubmit={placeOrder} className="checkout-form">
          <label>Full name<input required value={form.customerName} onChange={(e) => setForm({...form, customerName: e.target.value})} placeholder="Your name"/></label>
          <label>Phone number<input required type="tel" pattern="[0-9+ -]{8,15}" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} placeholder="Your phone number"/></label>
          <label>Delivery address<textarea required rows="3" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} placeholder="House number, street, area, city"/></label>
          <div className="checkout-total"><span>Order total</span><strong>{money(total)}</strong></div>
          <button className="primary-button full" disabled={placing}>{placing ? "Placing order..." : "Place order"}</button>
          <p className="demo-note">Demo project: no online payment is collected.</p>
        </form>
      </section></div>}
    </div>
  );
}
