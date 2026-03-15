"use client";

import PageShell from "../components/PageShell";
import Newsletter from "../components/Newsletter";
import { useState } from "react";
import { ShoppingBag, X, Plus, Minus, Search, Smartphone, MapPin, User, MessageSquare } from "lucide-react";

const categories = ["All", "Fever & Pain", "Vitamins", "Diabetes", "Heart", "Antibiotics", "Digestive", "Skin Care"];

const medicines = [
  { id: 1, name: "Paracetamol 500mg", brand: "Calpol", category: "Fever & Pain", price: 42, unit: "Strip of 15", rx: false, img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" },
  { id: 2, name: "Vitamin D3 60K", brand: "D-Rise", category: "Vitamins", price: 210, unit: "Strip of 4", rx: true, img: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&q=80" },
  { id: 3, name: "Metformin 500mg", brand: "Glycomet", category: "Diabetes", price: 95, unit: "Strip of 20", rx: true, img: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=400&q=80" },
  { id: 4, name: "Pan-D Capsule", brand: "Pantoprazole", category: "Digestive", price: 74, unit: "Strip of 10", rx: false, img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80" },
  { id: 5, name: "Atorvastatin 10mg", brand: "Lipitor", category: "Heart", price: 185, unit: "Strip of 10", rx: true, img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80" },
  { id: 6, name: "Vitamin C 1000mg", brand: "Limcee", category: "Vitamins", price: 120, unit: "Strip of 15", rx: false, img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80" },
];

const WHATSAPP_NUMBER = "919876543210"; 

export default function PharmacyCatalogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = medicines.filter(m => 
    (activeCategory === "All" || m.category === activeCategory) &&
    (m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.brand.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const addToCart = (med: any) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === med.id);
      if (existing) return prev.map(c => c.id === med.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...med, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c).filter(c => c.qty > 0));
  };

  const total = cart.reduce((sum, c) => sum + (c.price * c.qty), 0);

  const handleSubmit = () => {
    const itemsList = cart.map(c => `• ${c.name} x${c.qty} = ₹${c.price * c.qty}`).join("%0A");
    const msg =
      `🏥 *New Medicine Order*%0A%0A` +
      `*Customer:* ${form.name}%0A` +
      `*Phone:* ${form.phone}%0A` +
      `*Address:* ${form.address}%0A` +
      (form.notes ? `*Notes:* ${form.notes}%0A` : "") +
      `%0A*Order Details:*%0A${itemsList}%0A%0A` +
      `*Total: ₹${total}*`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <PageShell headerVariant="transparent">
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

          .pharm-page { font-family: 'Inter', sans-serif; background: #F9FAFB; color: #111827; min-height: 100vh; padding-bottom: 100px; }
          .hero-section { background: #fff; padding: 120px 24px 40px; border-bottom: 1px solid #E5E7EB; }
          .container { max-width: 1200px; margin: 0 auto; }
          .hero-label { color: #2563EB; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px; display: block; }
          .hero-title { font-size: clamp(28px, 5vw, 42px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; }
          
          .search-bar { position: relative; max-width: 500px; margin-top: 32px; }
          .search-input { width: 100%; padding: 14px 14px 14px 44px; background: #F3F4F6; border: 1.5px solid transparent; border-radius: 12px; font-size: 15px; transition: 0.2s; }
          .search-input:focus { background: #fff; border-color: #2563EB; outline: none; box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1); }
          .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #9CA3AF; }

          .cat-scroll { display: flex; gap: 8px; overflow-x: auto; padding: 20px 0; scrollbar-width: none; }
          .cat-pill { white-space: nowrap; padding: 10px 20px; border-radius: 100px; background: #fff; border: 1px solid #E5E7EB; font-size: 14px; font-weight: 500; cursor: pointer; transition: 0.2s; }
          .cat-pill.active { background: #111827; color: #fff; border-color: #111827; }

          .med-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 24px; margin-top: 40px; }
          .med-card { background: #fff; border-radius: 20px; border: 1px solid #E5E7EB; padding: 12px; transition: 0.3s; position: relative; }
          .med-card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05); border-color: #2563EB; }
          .img-box { border-radius: 14px; overflow: hidden; aspect-ratio: 1; background: #F9FAFB; margin-bottom: 12px; }
          .img-box img { width: 100%; height: 100%; object-fit: cover; }
          .rx-tag { position: absolute; top: 20px; right: 20px; background: #FEF2F2; color: #DC2626; padding: 4px 8px; border-radius: 6px; font-size: 10px; font-weight: 800; }
          .med-name { font-weight: 700; font-size: 16px; color: #111827; }
          .med-brand { font-size: 13px; color: #6B7280; margin: 2px 0 12px; }
          .card-btm { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #F3F4F6; padding-top: 12px; }
          .price { font-weight: 800; font-size: 18px; }
          .add-btn { background: #2563EB; color: #fff; border: none; padding: 8px 18px; border-radius: 10px; font-weight: 600; cursor: pointer; }

          /* Drawer Styles */
          .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(4px); z-index: 100; opacity: 0; pointer-events: none; transition: 0.3s; }
          .drawer-overlay.open { opacity: 1; pointer-events: auto; }
          .drawer { position: fixed; top: 0; right: 0; bottom: 0; width: 100%; max-width: 400px; background: #fff; z-index: 101; transform: translateX(100%); transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1); display: flex; flex-direction: column; }
          .drawer.open { transform: translateX(0); }
          .drawer-head { padding: 24px; border-bottom: 1px solid #F3F4F6; display: flex; justify-content: space-between; align-items: center; }
          .drawer-body { flex: 1; overflow-y: auto; padding: 24px; }
          
          .cart-item { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
          .qty-box { display: flex; align-items: center; background: #F3F4F6; border-radius: 8px; padding: 4px; gap: 8px; }
          .qty-btn { width: 24px; height: 24px; background: #fff; border: 1px solid #E5E7EB; border-radius: 4px; display: flex; align-items: center; justify-content: center; cursor: pointer; }

          .checkout-form { margin-top: 32px; border-top: 2px dashed #E5E7EB; padding-top: 24px; }
          .input-wrap { position: relative; margin-bottom: 12px; }
          .input-wrap svg { position: absolute; left: 12px; top: 12px; color: #9CA3AF; }
          .form-input { width: 100%; padding: 10px 10px 10px 40px; background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 10px; font-size: 14px; outline: none; }
          .form-input:focus { border-color: #2563EB; background: #fff; }

          .bill-box { background: #F9FAFB; border-radius: 12px; padding: 16px; margin: 20px 0; font-size: 14px; }
          .bill-row { display: flex; justify-content: space-between; margin-bottom: 8px; }
          .total-row { border-top: 1px solid #E5E7EB; padding-top: 10px; margin-top: 10px; font-weight: 700; font-size: 16px; }

          .wa-btn { width: 100%; background: #25D366; color: #fff; border: none; padding: 16px; border-radius: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; }
          .wa-btn:disabled { opacity: 0.5; cursor: not-allowed; }

          .fab-cart { position: fixed; bottom: 30px; right: 30px; background: #111827; color: #fff; padding: 16px 24px; border-radius: 100px; display: flex; gap: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); cursor: pointer; z-index: 50; }
        `}</style>

        <div className="pharm-page">
          <header className="hero-section">
            <div className="container">
              <span className="hero-label">Verified Pharmacy</span>
              <h1 className="hero-title">Medicines & Wellness<br/>delivered in 60 mins.</h1>
              
              <div className="search-bar">
                <Search className="search-icon" size={20} />
                <input 
                  className="search-input" 
                  placeholder="Search for medicines or brands..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="cat-scroll">
                {categories.map(c => (
                  <button 
                    key={c} 
                    className={`cat-pill ${activeCategory === c ? 'active' : ''}`}
                    onClick={() => setActiveCategory(c)}
                  >{c}</button>
                ))}
              </div>
            </div>
          </header>

          <div className="container">
            <div className="med-grid">
              {filtered.map(med => (
                <div key={med.id} className="med-card">
                  {med.rx && <span className="rx-tag">Rx REQUIRED</span>}
                  <div className="img-box"><img src={med.img} alt={med.name} /></div>
                  <div className="med-name">{med.name}</div>
                  <div className="med-brand">{med.brand} • {med.unit}</div>
                  <div className="card-btm">
                    <div className="price">₹{med.price}</div>
                    <button className="add-btn" onClick={() => addToCart(med)}>Add</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {cart.length > 0 && (
            <div className="fab-cart" onClick={() => setCartOpen(true)}>
              <ShoppingBag size={20} />
              <span style={{ fontWeight: 600 }}>{cart.length} Items • ₹{total}</span>
            </div>
          )}

          <div className={`drawer-overlay ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)} />
          <aside className={`drawer ${cartOpen ? 'open' : ''}`}>
            <div className="drawer-head">
              <h2 style={{ fontWeight: 700 }}>Your Cart</h2>
              <X size={24} onClick={() => setCartOpen(false)} style={{ cursor: 'pointer' }} />
            </div>
            
            <div className="drawer-body">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>{item.name}</div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>₹{item.price * item.qty}</div>
                  </div>
                  <div className="qty-box">
                    <button className="qty-btn" onClick={() => updateQty(item.id, -1)}><Minus size={12}/></button>
                    <span style={{ fontSize: '14px', fontWeight: 600 }}>{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, 1)}><Plus size={12}/></button>
                  </div>
                </div>
              ))}

              <div className="checkout-form">
                <h3 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '16px', color: '#6B7280' }}>DELIVERY DETAILS</h3>
                <div className="input-wrap"><User size={18}/><input className="form-input" placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})}/></div>
                <div className="input-wrap"><Smartphone size={18}/><input className="form-input" placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}/></div>
                <div className="input-wrap"><MapPin size={18}/><input className="form-input" placeholder="Full Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})}/></div>
                <div className="input-wrap"><MessageSquare size={18}/><input className="form-input" placeholder="Notes (Optional)" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}/></div>
                
                <div className="bill-box">
                  <div className="bill-row"><span>Items Total</span><span>₹{total}</span></div>
                  <div className="bill-row"><span>Delivery</span><span style={{ color: '#059669', fontWeight: 600 }}>FREE</span></div>
                  <div className="bill-row total-row"><span>Grand Total</span><span>₹{total}</span></div>
                </div>

                <button 
                  className="wa-btn" 
                  disabled={!form.name || !form.phone || !form.address}
                  onClick={handleSubmit}
                >
                  Confirm Order on WhatsApp
                </button>
              </div>
            </div>
          </aside>
        </div>
        <Newsletter />
      </>
    </PageShell>
  );
}