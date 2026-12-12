
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  ShoppingBag,
  ShoppingCart,
  Search,
  UserRound,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Star,
  ShieldCheck,
  Truck,
  RefreshCw,
  Package,
  Heart,
  CheckCircle2,
  LogOut,
  Lock,
  Leaf,
  ChevronDown,
  ShoppingBasket,
  AlertCircle
} from "lucide-react";

import {
  fetchProducts,
  setCategory,
  setSearchTerm,
  setSortBy,
  resetFilters,
  selectFilteredProducts,
  selectAllProducts
} from "./features/productsSlice";

import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  selectCartItems,
  selectCartCount,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectTotal
} from "./features/cartSlice";

import {
  login,
  logout
} from "./features/authSlice";

import {
  placeOrder
} from "./features/ordersSlice";

import "./App.css";

const money = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);

function App() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);
  const allProducts = useSelector(selectAllProducts);

  const cartItems = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectTotal);

  const loading = useSelector(
    (state) => state.products.loading
  );

  const error = useSelector(
    (state) => state.products.error
  );

  const category = useSelector(
    (state) => state.products.selectedCategory
  );

  const searchTerm = useSelector(
    (state) => state.products.searchTerm
  );

  const sortBy = useSelector(
    (state) => state.products.sortBy
  );

  const user = useSelector(
    (state) => state.auth.user
  );

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const orders = useSelector(
    (state) => state.orders.orders
  );

  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    if (allProducts.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, allProducts.length]);

  const categories = [
    "all",
    ...new Set(allProducts.map((p) => p.category))
  ];

  const goTo = (destination) => {
    setPage(destination);
    setMobileMenu(false);
    setSelectedProduct(null);
    setConfirmation(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chooseCategory = (value) => {
    dispatch(setCategory(value));
    setPage("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setLoginError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setLoginError("Please enter a valid email address.");
      return;
    }

    dispatch(
      login({
        name: email.split("@")[0],
        email: email
      })
    );

    setEmail("");
    setPassword("");
    setLoginError("");
    setShowLogin(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    goTo("home");
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      setShowLogin(true);
      return;
    }

    goTo("checkout");
  };

  const confirmOrder = () => {
    if (cartItems.length === 0) return;

    const order = {
      items: cartItems.map((item) => ({ ...item })),
      total: total
    };

    dispatch(placeOrder(order));
    dispatch(clearCart());

    setConfirmation({
      id: "ORD-" + "RECENT",
      total: total
    });

    goTo("confirmation");
  };

  const navigateShop = () => {
    dispatch(resetFilters());
    goTo("shop");
  };

  const ProductCard = ({ product }) => (
    <article className="product-card">
      <div className="product-image-wrap">
        <span className="product-category">
          {product.category}
        </span>

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        <button
          className="quick-view"
          onClick={() => setSelectedProduct(product)}
        >
          Quick View <ArrowRight size={14} />
        </button>
      </div>

      <div className="product-info">
        <div className="product-rating">
          <Star size={12} fill="currentColor" />
          {product.rating?.rate || "New"}
          <span className="rating-count">
            ({product.rating?.count || 0} reviews)
          </span>
        </div>

        <button
          className="product-title"
          onClick={() => setSelectedProduct(product)}
        >
          {product.title}
        </button>

        <div className="product-bottom">
          <strong>{money(product.price)}</strong>

          <button
            className="add-button"
            title="Add to cart"
            onClick={() => handleAddToCart(product)}
          >
            <Plus size={17} />
          </button>
        </div>
      </div>
    </article>
  );

  const ProductGrid = ({ items }) => (
    <div className="product-grid">
      {items.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );

  const Header = () => (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="brand"
          onClick={() => goTo("home")}
        >
          <span className="brand-icon">
            <ShoppingBasket size={21} />
          </span>
          Orderly<span className="brand-dot">.</span>
        </button>

        <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}>
          <button
            className={page === "home" ? "nav-active" : ""}
            onClick={() => goTo("home")}
          >
            HOME
          </button>

          <button
            className={page === "shop" ? "nav-active" : ""}
            onClick={navigateShop}
          >
            SHOP
          </button>

          <button
            className={page === "orders" ? "nav-active" : ""}
            onClick={() => goTo("orders")}
          >
            MY ORDERS
          </button>

          <button
            className={page === "about" ? "nav-active" : ""}
            onClick={() => goTo("about")}
          >
            ABOUT
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="header-icon"
            title="Search products"
            onClick={navigateShop}
          >
            <Search size={19} />
          </button>

          <button
            className="header-icon"
            title="My account"
            onClick={() =>
              isAuthenticated
                ? goTo("account")
                : setShowLogin(true)
            }
          >
            <UserRound size={19} />
          </button>

          <button
            className="header-icon cart-header"
            title="Shopping cart"
            onClick={() => goTo("cart")}
          >
            <ShoppingBag size={19} />

            {cartCount > 0 && (
              <span className="cart-badge">
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );

  const Footer = () => (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <button
            className="brand footer-logo"
            onClick={() => goTo("home")}
          >
            <span className="brand-icon">
              <ShoppingBasket size={20} />
            </span>
            Orderly<span className="brand-dot">.</span>
          </button>

          <p>
            Thoughtful shopping, beautiful finds,
            and a better everyday experience.
          </p>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <button onClick={() => goTo("home")}>Home</button>
          <button onClick={navigateShop}>Shop</button>
          <button onClick={() => goTo("orders")}>My Orders</button>
        </div>

        <div className="footer-column">
          <h4>YOUR ACCOUNT</h4>
          <button
            onClick={() =>
              isAuthenticated
                ? goTo("account")
                : setShowLogin(true)
            }
          >
            My Account
          </button>
          <button onClick={() => goTo("cart")}>Shopping Cart</button>
          <button onClick={() => goTo("orders")}>Order History</button>
        </div>

        <div className="footer-column">
          <h4>INFORMATION</h4>
          <span>Secure Shopping</span>
          <span>Customer Support</span>
          <span>Privacy & Security</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Orderly. All rights reserved.</span>
        <span>Designed with care.</span>
      </div>
    </footer>
  );

  const Loading = () => (
    <div className="loading-state">
      <RefreshCw className="spin" size={30} />
      <h3>Curating your collection</h3>
      <p>Please wait while we load the products.</p>
    </div>
  );

  const ErrorState = () => (
    <div className="empty-state error-state">
      <AlertCircle size={35} />
      <h3>Unable to load products</h3>
      <p>{error}</p>

      <button
        className="primary-button"
        onClick={() => dispatch(fetchProducts())}
      >
        Try Again
      </button>
    </div>
  );

  const EmptyState = ({ title, description }) => (
    <div className="empty-state">
      <ShoppingBag size={38} />
      <h3>{title}</h3>
      <p>{description}</p>
      <button
        className="primary-button"
        onClick={navigateShop}
      >
        Explore Products <ArrowRight size={15} />
      </button>
    </div>
  );

  const HomePage = () => (
    <>
      <main className="main-container">
        <section className="hero-section">
          <div className="hero-content">
            <span className="eyebrow">
              <Leaf size={13} /> THE ART OF EVERYDAY LIVING
            </span>

            <h1>
              Find beauty in
              <br />
              the <em>everyday.</em>
            </h1>

            <p>
              Discover a thoughtfully selected collection
              of essentials and beautiful finds. Shopping
              made simple, meaningful and delightful.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-button"
                onClick={navigateShop}
              >
                EXPLORE COLLECTION
                <ArrowRight size={16} />
              </button>

              <button
                className="text-button"
                onClick={() => chooseCategory("jewelery")}
              >
                Discover More
              </button>
            </div>

            <div className="hero-note">
              <ShieldCheck size={18} className="hero-note-icon" />
              <span>Thoughtful finds. Secure shopping. Simple living.</span>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-image-main">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
                alt="Elegant fashion collection"
              />
            </div>

            <div className="hero-floating-card">
              <span className="floating-star">
                <Star size={17} fill="currentColor" />
              </span>

              <div>
                <strong>A little something special</strong>
                <span>Made for your everyday.</span>
              </div>
            </div>

            <span className="hero-image-caption">
              DISCOVER YOUR STYLE
            </span>
          </div>
        </section>

        <section className="benefits-section">
          <div className="benefit">
            <Truck size={24} />
            <div>
              <strong>Free Shipping</strong>
              <span>On orders over $100</span>
            </div>
          </div>

          <div className="benefit">
            <ShieldCheck size={24} />
            <div>
              <strong>Secure Shopping</strong>
              <span>Protected checkout</span>
            </div>
          </div>

          <div className="benefit">
            <RefreshCw size={24} />
            <div>
              <strong>Easy Returns</strong>
              <span>Hassle-free experience</span>
            </div>
          </div>

          <div className="benefit">
            <Heart size={24} />
            <div>
              <strong>Made with Care</strong>
              <span>Curated selections</span>
            </div>
          </div>
        </section>

        <section className="category-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE OUR WORLD</span>
              <h2>Shop by category</h2>
              <p>Find something that feels just right.</p>
            </div>

            <button
              className="view-all"
              onClick={navigateShop}
            >
              VIEW ALL <ArrowRight size={15} />
            </button>
          </div>

          <div className="category-grid">
            {[
              {
                name: "Women's Fashion",
                value: "women's clothing",
                image: "photo-1483985988355-763728e1935b"
              },
              {
                name: "Men's Collection",
                value: "men's clothing",
                image: "photo-1516257984-b1b4d707412e"
              },
              {
                name: "Jewellery",
                value: "jewelery",
                image: "photo-1611652022419-a9419f74343d"
              },
              {
                name: "Electronics",
                value: "electronics",
                image: "photo-1498049794561-7780e7231661"
              }
            ].map((item) => (
              <button
                key={item.value}
                className="category-card"
                onClick={() => chooseCategory(item.value)}
              >
                <img
                  src={`https://images.unsplash.com/${item.image}?w=700`}
                  alt={item.name}
                  loading="lazy"
                />

                <span className="category-overlay">
                  {item.name}
                  <ArrowRight size={17} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="featured-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Featured collection</h2>
              <p>A few favourites worth discovering.</p>
            </div>

            <button
              className="view-all"
              onClick={navigateShop}
            >
              ALL PRODUCTS <ArrowRight size={15} />
            </button>
          </div>

          {loading && <Loading />}
          {!loading && error && <ErrorState />}

          {!loading && !error && (
            <ProductGrid items={allProducts.slice(0, 4)} />
          )}
        </section>

        <section className="promo-section">
          <div>
            <span className="eyebrow">A BETTER WAY TO SHOP</span>

            <h2>
              Make room for
              <br />
              <em>the little things.</em>
            </h2>

            <p>Discover your next favourite, all in one place.</p>

            <button
              className="light-button"
              onClick={navigateShop}
            >
              SHOP THE COLLECTION <ArrowRight size={15} />
            </button>
          </div>

          <div className="promo-decoration">
            <span>O.</span>
            <small>ORDERLY COLLECTION</small>
          </div>
        </section>
      </main>
    </>
  );

  const ShopPage = () => (
    <main className="main-container shop-page">
      <div className="page-intro">
        <span className="eyebrow">THE ORDERLY COLLECTION</span>
        <h1>Find your <em>favourite.</em></h1>
        <p>Explore our complete collection of everyday essentials.</p>
      </div>

      <div className="shop-toolbar">
        <div className="search-box">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) =>
              dispatch(setSearchTerm(e.target.value))
            }
          />

          {searchTerm && (
            <button
              onClick={() => dispatch(setSearchTerm(""))}
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="sort-box">
          <span>Sort by</span>

          <select
            value={sortBy}
            onChange={(e) =>
              dispatch(setSortBy(e.target.value))
            }
          >
            <option value="default">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <ChevronDown size={14} />
        </div>
      </div>

      <div className="shop-layout">
        <aside className="category-sidebar">
          <h3>Categories</h3>

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "category-active" : ""}
              onClick={() => dispatch(setCategory(item))}
            >
              <span>
                {item === "all"
                  ? "All Products"
                  : item.charAt(0).toUpperCase() + item.slice(1)}
              </span>

              {category === item && <CheckCircle2 size={14} />}
            </button>
          ))}

          <button
            className="clear-filters"
            onClick={() => dispatch(resetFilters())}
          >
            Clear Filters
          </button>
        </aside>

        <section className="shop-products">
          <div className="results-heading">
            <span>
              Showing <strong>{products.length}</strong> products
            </span>

            <span>{category === "all" ? "All categories" : category}</span>
          </div>

          {loading && <Loading />}
          {!loading && error && <ErrorState />}

          {!loading && !error && products.length > 0 && (
            <ProductGrid items={products} />
          )}

          {!loading && !error && products.length === 0 && (
            <EmptyState
              title="No products found"
              description="Try another search or category."
            />
          )}
        </section>
      </div>
    </main>
  );

  const CartPage = () => (
    <main className="main-container inner-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR SELECTION</span>
        <h1>Shopping <em>bag.</em></h1>
        <p>Review your selected items before checkout.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <EmptyState
            title="Your bag is waiting"
            description="You haven't added anything to your cart yet."
          />
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items-panel">
            <div className="cart-panel-heading">
              <h3>Your Items</h3>
              <span>{cartCount} items</span>
            </div>

            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="cart-item-details">
                  <span className="item-category">
                    {item.category}
                  </span>

                  <strong>{item.title}</strong>

                  <span className="cart-item-price">
                    {money(item.price)} each
                  </span>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.id))
                      }
                    >
                      <Minus size={13} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increaseQuantity(item.id))
                      }
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <div className="cart-item-end">
                  <strong>
                    {money(item.price * item.quantity)}
                  </strong>

                  <button
                    className="remove-button"
                    title="Remove item"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}

            <button
              className="continue-shopping"
              onClick={navigateShop}
            >
              <ArrowLeft size={14} /> Continue Shopping
            </button>
          </section>

          <aside className="summary-card">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{money(subtotal)}</span>
            </div>

            <div className="summary-row discount-row">
              <span>Discount (10%)</span>
              <span>-{money(discount)}</span>
            </div>

            <div className="summary-row">
              <span>Tax (5%)</span>
              <span>{money(tax)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>{subtotal >= 100 ? "FREE" : "$10.00"}</span>
            </div>

            <div className="shipping-message">
              <Truck size={17} />
              {subtotal >= 100
                ? "Your order qualifies for free shipping."
                : `Spend ${money(100 - subtotal)} more for free shipping.`}
            </div>

            <div className="summary-total">
              <strong>Total</strong>
              <strong>
                {money(total + (subtotal >= 100 ? 0 : 10))}
              </strong>
            </div>

            <button
              className="primary-button checkout-button"
              onClick={handleCheckout}
            >
              PROCEED TO CHECKOUT
              <ArrowRight size={16} />
            </button>

            <div className="secure-note">
              <Lock size={13} /> Secure checkout experience
            </div>
          </aside>
        </div>
      )}
    </main>
  );

  const CheckoutPage = () => (
    <main className="main-container inner-page">
      <div className="page-intro">
        <span className="eyebrow">ALMOST THERE</span>
        <h1>Secure <em>checkout.</em></h1>
        <p>Review your order and confirm your purchase.</p>
      </div>

      <div className="checkout-layout">
        <section className="checkout-card">
          <div className="checkout-heading">
            <div>
              <span className="eyebrow">STEP 01</span>
              <h2>Account Information</h2>
            </div>

            <CheckCircle2 color="#3b805c" />
          </div>

          {isAuthenticated ? (
            <div className="account-details">
              <UserRound size={21} />

              <div>
                <strong>{user?.name}</strong>
                <span>{user?.email}</span>
              </div>

              <span className="verified-label">Signed in</span>
            </div>
          ) : (
            <div className="login-prompt">
              <p>Please sign in to continue.</p>

              <button
                className="primary-button"
                onClick={() => setShowLogin(true)}
              >
                SIGN IN
              </button>
            </div>
          )}

          <div className="checkout-heading second-heading">
            <div>
              <span className="eyebrow">STEP 02</span>
              <h2>Order Items</h2>
            </div>

            <Package color="#3b805c" />
          </div>

          {cartItems.map((item) => (
            <div className="checkout-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div>
                <strong>{item.title}</strong>
                <span>Quantity: {item.quantity}</span>
              </div>

              <strong>
                {money(item.price * item.quantity)}
              </strong>
            </div>
          ))}

          <div className="checkout-heading second-heading">
            <div>
              <span className="eyebrow">STEP 03</span>
              <h2>Payment Method</h2>
            </div>

            <ShieldCheck color="#3b805c" />
          </div>

          <div className="payment-option">
            <span className="payment-radio" />

            <div>
              <strong>Demo Payment</strong>
              <span>No real payment will be collected.</span>
            </div>

            <CheckCircle2 size={17} />
          </div>

          <p className="demo-disclaimer">
            This is an academic demonstration. The checkout
            process simulates an order confirmation and does
            not process actual payments.
          </p>
        </section>

        <aside className="summary-card checkout-summary">
          <h3>Payment Summary</h3>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>

          <div className="summary-row discount-row">
            <span>Discount</span>
            <span>-{money(discount)}</span>
          </div>

          <div className="summary-row">
            <span>Tax</span>
            <span>{money(tax)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>{subtotal >= 100 ? "FREE" : "$10.00"}</span>
          </div>

          <div className="summary-total">
            <strong>Final Total</strong>
            <strong>
              {money(total + (subtotal >= 100 ? 0 : 10))}
            </strong>
          </div>

          <button
            className="primary-button checkout-button"
            onClick={confirmOrder}
            disabled={!isAuthenticated || cartItems.length === 0}
          >
            CONFIRM ORDER <ArrowRight size={16} />
          </button>

          {!isAuthenticated && (
            <p className="demo-disclaimer">
              Sign in before confirming your order.
            </p>
          )}
        </aside>
      </div>
    </main>
  );

  const ConfirmationPage = () => (
    <main className="main-container confirmation-page">
      <div className="confirmation-card">
        <div className="success-icon">
          <CheckCircle2 size={42} />
        </div>

        <span className="eyebrow">ORDER SUCCESSFULLY PLACED</span>

        <h1>
          Thank you for <em>shopping.</em>
        </h1>

        <p>
          Your order has been confirmed. We appreciate
          your choice and hope you enjoy your purchase.
        </p>

        <div className="confirmation-details">
          <div>
            <span>Order Number</span>
            <strong>
              {orders[0]?.id || confirmation?.id}
            </strong>
          </div>

          <div>
            <span>Order Status</span>
            <strong className="confirmed-status">
              Confirmed
            </strong>
          </div>

          <div>
            <span>Total Amount</span>
            <strong>
              {money(orders[0]?.total ?? confirmation?.total ?? 0)}
            </strong>
          </div>
        </div>

        <button
          className="primary-button"
          onClick={() => goTo("orders")}
        >
          VIEW MY ORDERS <ArrowRight size={15} />
        </button>

        <button
          className="text-button"
          onClick={navigateShop}
        >
          Continue Shopping
        </button>
      </div>
    </main>
  );

  const OrdersPage = () => (
    <main className="main-container inner-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR PURCHASES</span>
        <h1>Order <em>history.</em></h1>
        <p>All your recent orders in one place.</p>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          description="Your confirmed orders will appear here."
        />
      ) : (
        <div className="order-history-list">
          {orders.map((order) => (
            <div className="history-card" key={order.id}>
              <div className="history-heading">
                <div>
                  <strong>{order.id}</strong>
                  <span>{order.date}</span>
                </div>

                <span className="order-status">
                  <CheckCircle2 size={15} />
                  {order.status}
                </span>
              </div>

              <div className="history-products">
                {order.items.map((item, index) => (
                  <div
                    className="history-product"
                    key={`${item.id}-${index}`}
                  >
                    <img src={item.image} alt={item.title} />

                    <div>
                      <strong>{item.title}</strong>
                      <span>
                        Quantity: {item.quantity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="history-footer">
                <span>
                  {order.items.length} product types
                </span>

                <strong>{money(order.total)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );

  const AccountPage = () => (
    <main className="main-container inner-page">
      <div className="page-intro">
        <span className="eyebrow">YOUR PERSONAL SPACE</span>
        <h1>My <em>account.</em></h1>
      </div>

      <div className="account-card">
        <div className="account-avatar">
          <UserRound size={36} />
        </div>

        <h2>{user?.name}</h2>
        <p>{user?.email}</p>

        <div className="account-stats">
          <div>
            <strong>{orders.length}</strong>
            <span>Total Orders</span>
          </div>

          <div>
            <strong>{cartCount}</strong>
            <span>Cart Items</span>
          </div>
        </div>

        <button
          className="primary-button"
          onClick={() => goTo("orders")}
        >
          VIEW ORDER HISTORY
        </button>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={15} /> Sign Out
        </button>
      </div>
    </main>
  );

  const AboutPage = () => (
    <main className="main-container inner-page about-page">
      <div className="page-intro">
        <span className="eyebrow">A LITTLE ABOUT US</span>
        <h1>Shopping made <em>simple.</em></h1>
        <p>
          Orderly is a demonstration e-commerce platform
          created to make product discovery and order
          management simple and enjoyable.
        </p>
      </div>

      <div className="about-grid">
        <div>
          <Leaf size={28} />
          <h3>Thoughtful Selection</h3>
          <p>Explore products across multiple categories.</p>
        </div>

        <div>
          <ShoppingBag size={28} />
          <h3>Simple Shopping</h3>
          <p>Manage your cart and review every purchase.</p>
        </div>

        <div>
          <ShieldCheck size={28} />
          <h3>Secure Experience</h3>
          <p>Simulated account and checkout workflows.</p>
        </div>
      </div>
    </main>
  );

  const ProductModal = () => (
    selectedProduct && (
      <div
        className="modal-backdrop"
        onClick={() => setSelectedProduct(null)}
      >
        <div
          className="product-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="modal-close"
            onClick={() => setSelectedProduct(null)}
          >
            <X size={18} />
          </button>

          <div className="modal-image">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
            />
          </div>

          <div className="modal-details">
            <span className="eyebrow">
              {selectedProduct.category}
            </span>

            <h2>{selectedProduct.title}</h2>

            <div className="modal-rating">
              <Star size={14} fill="currentColor" />
              {selectedProduct.rating?.rate || "New"}
              <span>
                ({selectedProduct.rating?.count || 0} reviews)
              </span>
            </div>

            <strong className="modal-price">
              {money(selectedProduct.price)}
            </strong>

            <p>{selectedProduct.description}</p>

            <button
              className="primary-button"
              onClick={() => {
                handleAddToCart(selectedProduct);
                setSelectedProduct(null);
              }}
            >
              <ShoppingBag size={16} />
              ADD TO BAG
            </button>
          </div>
        </div>
      </div>
    )
  );

  const LoginModal = () => (
    showLogin && (
      <div
        className="modal-backdrop"
        onClick={() => setShowLogin(false)}
      >
        <div
          className="login-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="modal-close"
            onClick={() => setShowLogin(false)}
          >
            <X size={18} />
          </button>

          <div className="login-logo">
            <ShoppingBasket size={25} />
          </div>

          <span className="eyebrow">WELCOME TO ORDERLY</span>

          <h2>Good to have you here.</h2>

          <p>Sign in to manage your account and orders.</p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {loginError && (
              <div className="error-message">
                <AlertCircle size={15} />
                {loginError}
              </div>
            )}

            <button
              className="primary-button login-submit"
              type="submit"
            >
              SIGN IN <ArrowRight size={15} />
            </button>
          </form>

          <small className="login-disclaimer">
            Demo login: enter any valid email and a password.
            No real account is created.
          </small>
        </div>
      </div>
    )
  );

  return (
    <div className="app">
      <Header />

      {page === "home" && <HomePage />}
      {page === "shop" && <ShopPage />}
      {page === "cart" && <CartPage />}
      {page === "checkout" && <CheckoutPage />}
      {page === "confirmation" && <ConfirmationPage />}
      {page === "orders" && <OrdersPage />}
      {page === "account" && <AccountPage />}
      {page === "about" && <AboutPage />}

      <Footer />

      <ProductModal />
      <LoginModal />
    </div>
  );
}

export default App;
