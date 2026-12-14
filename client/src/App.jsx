import { useEffect, useMemo, useState } from 'react';
import { ShoppingCart, ChefHat, UserCircle, Search, Plus, Minus, Trash2, ArrowRight, CheckCircle2, Utensils, CreditCard, Home } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const categories = ['Meals', 'Snacks', 'Namkeens', 'Sweets'];
const photos = {
  Meals: [
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=85',
    'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=700&q=85',
    'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=700&q=85',
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&q=85',
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700&q=85',
    'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=85'
  ],
  Snacks: [
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=85',
    'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700&q=85',
    'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700&q=85',
    'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=700&q=85',
    'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=700&q=85'
  ],
  Namkeens: [
    'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=700&q=85',
    'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=700&q=85',
    'https://images.unsplash.com/photo-1599909533730-f9d4d4d3b2e9?w=700&q=85'
  ],
  Sweets: [
    'https://images.unsplash.com/photo-1601303516534-4f4d4f1f5f7b?w=700&q=85',
    'https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=700&q=85',
    'https://images.unsplash.com/photo-1605197161470-5d2a2a3f3f9b?w=700&q=85'
  ]
};
const categoryPhotos = {
  Meals: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85',
  Snacks: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&q=85',
  Namkeens: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=900&q=85',
  Sweets: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=900&q=85'
};
const heroPhoto = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1600&q=90';
const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function App() {
  const [products, setProducts] = useState([]);
  const [active, setActive] = useState('Meals');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState('home');
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });
  const [payment, setPayment] = useState('Cash on Delivery');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`${API}/api/products`).then(async r => { const d = await r.json(); if (!r.ok) throw new Error(d.message || 'Menu unavailable'); setProducts(d.products || []); })
      .catch(() => setError('Menu service is not connected. Start the API server and MongoDB, then refresh.'))
      .finally(() => setLoading(false));
  }, []);

  const shown = useMemo(() => products.filter(p => (active === 'All' || p.category === active) && p.name.toLowerCase().includes(search.trim().toLowerCase())), [products, active, search]);
  const total = cart.reduce((s, p) => s + p.price * p.quantity, 0);
  const count = cart.reduce((s, p) => s + p.quantity, 0);
  const photoFor = item => { const list = photos[item.category] || [categoryPhotos[item.category]]; const index = Math.max(0, products.findIndex(p => p._id === item._id)); return list[index % list.length]; };
  const add = item => setCart(old => { const found = old.find(p => p._id === item._id); return found ? old.map(p => p._id === item._id ? { ...p, quantity: p.quantity + 1 } : p) : [...old, { ...item, quantity: 1 }]; });
  const qty = (id, delta) => setCart(old => old.map(p => p._id === id ? { ...p, quantity: p.quantity + delta } : p).filter(p => p.quantity > 0));

  async function placeOrder(e) {
    e.preventDefault(); setSubmitting(true); setError('');
    try {
      const r = await fetch(`${API}/api/orders`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ customer, paymentMethod: payment, items: cart.map(p => ({ productId: p._id, quantity: p.quantity })) }) });
      const d = await r.json(); if (!r.ok) throw new Error(d.message || 'Order could not be placed.');
      setOrderId(d.orderId || d._id || 'TM-1001'); setCart([]); setPage('success');
    } catch (err) { setError(err.message); } finally { setSubmitting(false); }
  }

  const Header = () => <header className="site-header">
    <a className="brand" href="#home" onClick={e => { e.preventDefault(); setPage('home'); }}><span className="brand-icon"><ChefHat size={35}/></span><span><b>TM Recipes</b><small>Homemade with Love</small></span></a>
    <nav><a href="#home" onClick={e => { e.preventDefault(); setPage('home'); }}>Home</a><a href="#menu" onClick={e => { e.preventDefault(); setPage('home'); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); }}>Menu⌄</a><a href="#about" onClick={e => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}>About</a><a href="#contact">Contact</a></nav>
    <div className="header-actions"><button className="cart-icon" onClick={() => setPage('cart')} aria-label="Open cart"><ShoppingCart size={23}/>{count > 0 && <b>{count}</b>}</button><button className="login-button" onClick={() => setPage('checkout')}>Login</button></div>
  </header>;

  return <div className="app-shell"><Header/>
    {page === 'home' && <>
      <main id="home">
        <section className="hero-banner" style={{ backgroundImage: `linear-gradient(90deg, rgba(28,20,12,.76), rgba(28,20,12,.08)),url(${heroPhoto})` }}><div className="hero-copy"><h1>TM Recipes</h1><h2>Homemade Food,<br/>Now at Your Doorstep!</h2><p>Fresh • Healthy • Delicious</p><button onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>Order Now <ArrowRight size={16}/></button></div></section>
        <section className="categories-section"><h2><span></span>Our Categories<span></span></h2><div className="category-tiles">{categories.map(c => <button className="category-tile" key={c} onClick={() => { setActive(c); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); }}><img src={categoryPhotos[c]} alt=""/><b>{c}</b></button>)}</div></section>
        <section className="menu-section" id="menu"><div className="menu-title"><div><div className="eyebrow">FRESH FROM OUR KITCHEN</div><h2>{active === 'All' ? 'Our Menu' : active}</h2><p>Wholesome food for every mood</p></div><label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes..."/></label></div>
          <div className="category-pills">{categories.map(c => <button className={active === c ? 'selected' : ''} onClick={() => setActive(c)} key={c}>{c}</button>)}</div>
          {error && <div className="error-banner">{error}</div>}{loading ? <p className="loading">Loading menu...</p> : <div className="food-grid">{shown.map(item => <article className="food-card" key={item._id}><img src={photoFor(item)} alt={item.name} loading="lazy" onError={e => { e.currentTarget.src = categoryPhotos[item.category]; }}/><div className="food-info"><h3>{item.name}</h3><b>{money(item.price)}</b><button onClick={() => add(item)}>Add to Cart</button></div></article>)}{!shown.length && <p>No dishes found.</p>}</div>}
        </section>
        <section className="about-strip" id="about"><div><h2>Homemade with Love</h2><p>Freshly prepared favourites, made with care and served right to your doorstep.</p></div><img src={categoryPhotos.Sweets} alt="Homemade sweets"/></section>
      </main><footer id="contact">© {new Date().getFullYear()} TM Recipes · Homemade with Love</footer>
    </>}

    {page === 'cart' && <main className="page-wrap"><h1><ShoppingCart/> Your Cart</h1>{cart.length === 0 ? <div className="empty-cart"><p>Your cart is empty.</p><button className="green-button" onClick={() => setPage('home')}>Browse Menu</button></div> : <><div className="cart-table"><div className="cart-table-head"><b>Item</b><b>Price</b><b>Quantity</b><b>Total</b><span/></div>{cart.map(p => <div className="cart-line" key={p._id}><div className="cart-product"><img src={photoFor(p)} alt=""/><b>{p.name}</b></div><span>{money(p.price)}</span><div className="quantity"><button onClick={() => qty(p._id, -1)}><Minus size={14}/></button>{p.quantity}<button onClick={() => qty(p._id, 1)}><Plus size={14}/></button></div><b>{money(p.price * p.quantity)}</b><button className="remove" onClick={() => qty(p._id, -p.quantity)} aria-label="Remove"><Trash2 size={17}/></button></div>)}</div><div className="cart-total"><b>Total Amount:</b><strong>{money(total)}</strong></div><div className="cart-actions"><button className="outline-button" onClick={() => setPage('home')}><ArrowRight className="back-arrow" size={16}/> Continue Shopping</button><button className="green-button" onClick={() => setPage('checkout')}>Proceed to Checkout <ArrowRight size={16}/></button></div></>}</main>}

    {page === 'checkout' && <main className="page-wrap"><h1><CreditCard/> Checkout</h1><form className="checkout-layout" onSubmit={placeOrder}><section className="checkout-card"><h2>Delivery Details</h2><label>Full Name *<input required value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} placeholder="Enter your name"/></label><label>Address *<textarea required rows="3" value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} placeholder="House number, street, area"/></label><label>Phone Number *<input required inputMode="tel" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} placeholder="10-digit phone number"/></label></section><section className="checkout-card"><h2>Payment Method</h2>{['Cash on Delivery', 'UPI', 'Card Payment', 'Net Banking'].map(m => <label className="radio-line" key={m}><input type="radio" name="payment" checked={payment === m} onChange={() => setPayment(m)}/>{m}</label>)}<div className="checkout-total"><span>Total Amount</span><b>{money(total)}</b></div>{error && <div className="error-banner">{error}</div>}<button className="green-button place-order" disabled={!cart.length || submitting}>{submitting ? 'Placing Order...' : 'Place Order'}</button><small className="demo-note">Demo checkout · No online payment is collected</small></section></form></main>}

    {page === 'success' && <main className="success-page"><div><CheckCircle2 size={68}/><h1>Order Placed Successfully!</h1><p>Thank you for choosing TM Recipes.</p><p>Your order <b>#{orderId}</b> will be prepared with care.</p><button className="green-button" onClick={() => setPage('home')}><Home size={16}/> Back to Home</button></div><img src={categoryPhotos.Meals} alt="Freshly prepared meal"/></main>}
  </div>;
}
