import React, { useState } from 'react';
import { ChefHat, Package, Phone, Mail, MapPin, Tag } from 'lucide-react';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  
  // CAMBIA ESTE NÚMERO por tu número de WhatsApp (con código de país, sin +)
  const whatsappNumber = '573135993021'; // Ejemplo: 57 + tu número

  const products = [
    {
      id: 1,
      name: 'Minipastel de Pollo',
      description: 'Deliciosos minipasteles rellenos de pollo',
      quantity: '30 unidades',
      price: 39000,
      promoPrice: 24000,
      category: 'pasteles',
      isBox: true
    },
    {
      id: 2,
      name: 'Miniempanada Papa-Tocineta',
      description: 'Crujientes empanadas con papa y tocineta',
      quantity: '40 unidades',
      price: 35000,
      promoPrice: 24000,
      category: 'empanadas',
      isBox: true
    },
    {
      id: 3,
      name: 'Miniempanada Carne-Papa',
      description: 'Empanadas de carne molida con papa',
      quantity: '40 unidades',
      price: 35000,
      promoPrice: 24000,
      category: 'empanadas',
      isBox: true
    },
    {
      id: 4,
      name: 'Miniempanada de Papa',
      description: 'Tradicionales empanadas de papa',
      quantity: '40 unidades',
      price: 27000,
      promoPrice: 24000,
      category: 'empanadas',
      isBox: true
    },
    {
      id: 5,
      name: 'Pastel de Pollo-Papa Personal',
      description: 'Pastel individual para disfrutar',
      quantity: '1 unidad',
      price: 5000,
      category: 'personales',
      isBox: false
    },
    {
      id: 6,
      name: 'Empanada Carne Desmechada-Papa',
      description: 'Empanada personal de carne desmechada',
      quantity: '1 unidad',
      price: 5000,
      category: 'personales',
      isBox: false
    },
    {
      id: 7,
      name: 'Empanada Carne Molida-Papa',
      description: 'Empanada personal de carne molida',
      quantity: '1 unidad',
      price: 4000,
      category: 'personales',
      isBox: false
    }
  ];

  const categories = [
    { id: 'todos', name: 'Todos' },
    { id: 'pasteles', name: 'Pasteles' },
    { id: 'empanadas', name: 'Empanadas' },
    { id: 'personales', name: 'Personales' }
  ];

  const filteredProducts = selectedCategory === 'todos' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleGeneralWhatsApp = () => {
    const message = 'Hola! Me gustaría conocer más sobre sus productos de Santa Isabel';
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="app">
      {/* Botón flotante de WhatsApp */}
      <button className="whatsapp-float" onClick={handleGeneralWhatsApp} title="Contáctanos por WhatsApp">
        <svg viewBox="0 0 32 32" className="whatsapp-icon">
          <path fill="currentColor" d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 7.933-2.127c2.42 1.37 5.173 2.127 8.067 2.127 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.467c-2.482 0-4.908-0.646-7.07-1.87l-0.507-0.292-4.713 1.262 1.262-4.669-0.292-0.508c-1.207-2.100-1.847-4.507-1.847-6.992 0-7.51 6.11-13.62 13.62-13.62s13.62 6.11 13.62 13.62-6.557 13.070-14.073 13.070zM21.305 19.26c-0.346-0.174-2.049-1.007-2.366-1.123-0.316-0.117-0.547-0.174-0.776 0.174s-0.892 1.123-1.094 1.347c-0.201 0.231-0.403 0.26-0.749 0.087-0.346-0.174-1.461-0.537-2.785-1.715-1.030-0.916-1.726-2.048-1.927-2.394s-0.022-0.534 0.152-0.707c0.156-0.155 0.346-0.403 0.519-0.605 0.174-0.201 0.231-0.346 0.346-0.577 0.116-0.231 0.058-0.433-0.028-0.606s-0.776-1.87-1.063-2.565c-0.280-0.672-0.56-0.58-0.776-0.591-0.2-0.010-0.431-0.012-0.661-0.012s-0.604 0.086-0.92 0.433c-0.316 0.346-1.206 1.179-1.206 2.873s1.235 3.333 1.406 3.561c0.174 0.231 2.395 3.716 5.847 5.187 0.817 0.349 1.455 0.558 1.952 0.715 0.822 0.262 1.569 0.225 2.161 0.136 0.659-0.098 2.049-0.835 2.338-1.642 0.289-0.807 0.289-1.501 0.202-1.642-0.086-0.14-0.317-0.231-0.663-0.405z"/>
        </svg>
      </button>

      <header className="header">
        <div className="header-content">
          <div className="logo-container">
            <div className="logo-icon">
              <ChefHat size={40} />
            </div>
          </div>
          <h1 className="title">SANTA ISABEL</h1>
          <p className="subtitle">REPOSTERÍA ARTESANAL</p>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h2 className="hero-title">Línea Amarilla</h2>
          <p className="hero-text">Pastelería artesanal de la más alta calidad</p>
          <p className="hero-note">* Todos nuestros productos incluyen salsa agridulce de la casa</p>
        </div>
      </section>

      {/* Promo Banner */}
      <div className="promo-banner">
        <div className="promo-content">
          <Tag className="promo-icon" size={24} />
          <div>
            <p className="promo-title">¡Promoción Especial!</p>
            <p className="promo-text">
              Todas las cajas con más de una unidad a solo <span className="promo-price">$24.000</span>
            </p>
            <p className="promo-validity">Válido hasta el 25 de noviembre de 2025</p>
          </div>
        </div>
      </div>

      <div className="categories">
        <div className="categories-container">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <section className="products">
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              {product.isBox && (
                <div className="promo-badge">
                  <Tag size={16} />
                  <span>PROMO</span>
                </div>
              )}
              <div className="product-stripe"></div>
              <div className="product-content">
                <div className="product-header">
                  <Package className="product-icon" size={32} />
                  <span className="product-quantity">{product.quantity}</span>
                </div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  {product.isBox ? (
                    <div className="price-container">
                      <span className="product-price-old">{formatPrice(product.price)}</span>
                      <span className="product-price-promo">{formatPrice(product.promoPrice)}</span>
                    </div>
                  ) : (
                    <span className="product-price">{formatPrice(product.price)}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact">
        <div className="contact-content">
          <h3 className="contact-title">Contáctanos</h3>
          <div className="contact-items">
            <div className="contact-item">
              <Phone size={20} />
              <span>Pedidos y consultas</span>
            </div>
            <div className="contact-item">
              <Mail size={20} />
              <span>Atención personalizada</span>
            </div>
            <div className="contact-item">
              <MapPin size={20} />
              <span>Entrega a domicilio</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <p>© 2024 Santa Isabel - Repostería Artesanal | Hecho con amor y dedicación</p>
        </div>
      </footer>
    </div>
  );
}

export default App;