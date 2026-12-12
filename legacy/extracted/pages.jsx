function HomePage({ go, cart }) {
  const { Hero, SectionHeading, ProductGrid, ProductCard, DropSection, Statement, Promo, ServiceStrip, Newsletter } = window.TK;
  const D = window.TK_DATA;
  return (
    <>
      <Hero image={D.campaign} onPrimary={go.anchor('#shop')} onSecondary={go.anchor('#about')} />
      <section className="tk-product-section tk-wrap" id="shop">
        <SectionHeading eyebrow="01 / THE EVERYDAY EDIT" title="Made to move." onLink={go.anchor('#shop')} />
        <ProductGrid>
          {D.products.map((p) => (
            <ProductCard key={p.id} {...p} saved={cart.wish.includes(p.id)} onSave={() => cart.toggleWish(p.id)} onQuickAdd={() => cart.quickAdd(p)} onOpen={() => go.product(p.id)} />
          ))}
        </ProductGrid>
      </section>
      <DropSection image={D.campaign} onCta={go.anchor('#shop')} />
      <Statement />
      <Promo />
      <ServiceStrip />
      <Newsletter />
    </>
  );
}
window.HomePage = HomePage;

function ProductPage({ id, go, cart }) {
  const { Eyebrow, Price, SizeSelector, QuantityStepper, Button, Icon, ProductGrid, ProductCard, SectionHeading } = window.TK;
  const D = window.TK_DATA;
  const p = D.products.find((x) => x.id === id) || D.products[0];
  const [size, setSize] = React.useState(null);
  const [qty, setQty] = React.useState(1);
  const [err, setErr] = React.useState(false);
  React.useEffect(() => { setSize(null); setQty(1); setErr(false); }, [id]);
  const sel = p.sizes.find((s) => s.label === size);
  const add = () => { if (!size) { setErr(true); return; } cart.add(p, size, qty); };
  const saved = cart.wish.includes(p.id);
  return (
    <div className="tk-wrap">
      <nav className="tk-breadcrumb" aria-label="Breadcrumb"><a href="#top" onClick={go.home}>HOME</a><span>/</span><a href="#shop" onClick={go.anchor('#shop')}>ALL DENIM</a><span>/</span><span style={{ color: 'var(--ink)' }}>{p.name.toUpperCase()}</span></nav>
      <div className="tk-pdp">
        <div className="tk-pdp-gallery">
          <div className="tk-product-image"><img className="tk-fill" src={p.image} alt={p.name} style={{ objectFit: 'cover' }} /></div>
          <div className="tk-product-image"><img className="tk-fill" src={D.campaign} alt={p.name + ' worn'} style={{ objectFit: 'cover', objectPosition: '62% center' }} /></div>
        </div>
        <div className="tk-pdp-info">
          <Eyebrow style={{ color: 'var(--muted)', marginBottom: 18 }}>{(p.badge ? p.badge + ' — ' : '') + p.subtitle.toUpperCase()}</Eyebrow>
          <h1>{p.name}</h1>
          <Price price={p.price} compareAt={p.compareAt} />
          <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 10 }}>Inclusive of all taxes · SKU {p.sku}</p>
          <div className="tk-pdp-label"><span style={{ color: err ? 'var(--red)' : undefined }}>{err ? 'PLEASE SELECT A SIZE' : 'SELECT AGE / SIZE'}</span><button onClick={() => document.getElementById('size-guide').open = true}>SIZE GUIDE</button></div>
          <SizeSelector sizes={p.sizes} value={size} onChange={(s) => { setSize(s); setErr(false); setQty(1); }} />
          <div className="tk-pdp-buy">
            <QuantityStepper value={qty} onChange={setQty} max={sel ? sel.stock : 10} />
            <Button onClick={add}>ADD TO BAG</Button>
            <button className="tk-wish" aria-label="Save to wishlist" aria-pressed={saved} onClick={() => cart.toggleWish(p.id)}><Icon name="heart" size={18} /></button>
          </div>
          <div className="tk-accordion">
            <details open><summary>DESCRIPTION <Icon name="plus" size={14} /></summary><div className="tk-acc-body">{p.description}</div></details>
            <details id="size-guide"><summary>SIZE GUIDE <Icon name="plus" size={14} /></summary><div className="tk-acc-body">
              <table className="tk-size-table"><thead><tr><th>AGE</th><th>HEIGHT</th><th>WAIST</th></tr></thead><tbody>
                {[['2–3Y','92–98'],['4–5Y','104–110'],['6–7Y','116–122'],['8–9Y','128–134'],['10–11Y','140–146'],['12–13Y','152–158']].map(([a,h],i)=><tr key={a}><td>{a}</td><td>{h} cm</td><td>{50 + i * 3}–{52 + i * 3} cm</td></tr>)}
              </tbody></table>
            </div></details>
            <details><summary>SHIPPING <Icon name="plus" size={14} /></summary><div className="tk-acc-body">Free shipping on orders above ₹999. Dispatched in 1–2 working days, delivered across India in 3–7 days.</div></details>
            <details><summary>EXCHANGES <Icon name="plus" size={14} /></summary><div className="tk-acc-body">Wrong size? Request an exchange within 7 days of delivery from your account. Simple, stress-free.</div></details>
          </div>
        </div>
      </div>
      <section className="tk-product-section">
        <SectionHeading eyebrow="YOU MAY ALSO LIKE" title="Made to move." onLink={go.anchor('#shop')} />
        <ProductGrid>{D.products.filter((x) => x.id !== p.id).concat(D.products.filter((x) => x.id === p.id)).map((x) => <ProductCard key={x.id} {...x} saved={cart.wish.includes(x.id)} onSave={() => cart.toggleWish(x.id)} onQuickAdd={() => cart.quickAdd(x)} onOpen={() => go.product(x.id)} />)}</ProductGrid>
      </section>
    </div>
  );
}
window.ProductPage = ProductPage;

function CheckoutPage({ go, cart }) {
  const { Field, ChoiceCard, Button, LineItem, OrderSummary, Eyebrow } = window.TK;
  const [pay, setPay] = React.useState('razorpay');
  const [errors, setErrors] = React.useState({});
  const submit = (e) => {
    e.preventDefault();
    const f = e.target.elements; const er = {};
    if (!/^\S+@\S+\.\S+$/.test(f.email.value)) er.email = 'Enter a valid email';
    if (!/^[0-9+ ]{10,14}$/.test(f.phone.value)) er.phone = 'Enter a 10-digit mobile number';
    ['name', 'address', 'city', 'pin'].forEach((k) => { if (!f[k].value.trim()) er[k] = 'Required'; });
    setErrors(er);
    if (Object.keys(er).length === 0) cart.placeOrder({ pay, email: f.email.value, name: f.name.value });
  };
  if (cart.items.length === 0) return <div className="tk-wrap tk-confirm"><h1>Your bag<br /><em>is empty.</em></h1><Button onClick={go.home}>SHOP THE DROP</Button></div>;
  return (
    <form className="tk-wrap tk-checkout" onSubmit={submit} noValidate>
      <div>
        <nav className="tk-breadcrumb" style={{ paddingTop: 0, marginBottom: 26 }}><a href="#top" onClick={go.home}>HOME</a><span>/</span><span style={{ color: 'var(--ink)' }}>CHECKOUT</span></nav>
        <h2>Checkout.</h2>
        <div className="tk-checkout-step">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}><Eyebrow style={{ margin: 0, color: 'var(--muted)' }}>01 / CONTACT</Eyebrow><span style={{ fontSize: 10, color: 'var(--muted)' }}>Checking out as guest · <a href="#" style={{ borderBottom: '1px solid', color: 'var(--ink)' }}>Log in</a></span></div>
          <Field label="EMAIL ADDRESS" name="email" type="email" placeholder="you@example.com" error={errors.email} />
          <Field label="MOBILE NUMBER" name="phone" type="tel" placeholder="+91 98765 43210" error={errors.phone} />
        </div>
        <div className="tk-checkout-step">
          <Eyebrow>02 / SHIPPING ADDRESS</Eyebrow>
          <Field label="FULL NAME" name="name" error={errors.name} />
          <Field label="ADDRESS" name="address" placeholder="House no., street, area" error={errors.address} />
          <div className="tk-field-row"><Field label="CITY" name="city" error={errors.city} /><Field label="PIN CODE" name="pin" inputMode="numeric" error={errors.pin} /></div>
          <Field label="STATE" as="select" name="state" options={['Maharashtra', 'Karnataka', 'Delhi', 'Tamil Nadu', 'Telangana', 'West Bengal', 'Gujarat']} />
        </div>
        <div className="tk-checkout-step">
          <Eyebrow>03 / PAYMENT</Eyebrow>
          <div style={{ display: 'grid', gap: 8 }}>
            <ChoiceCard name="pay" value="razorpay" checked={pay === 'razorpay'} onChange={setPay} title="Pay online — Razorpay" note="UPI, cards, netbanking, wallets" />
            <ChoiceCard name="pay" value="cod" checked={pay === 'cod'} onChange={setPay} title="Cash on Delivery" note="Pay when your order arrives" />
          </div>
        </div>
        <Button block type="submit">{pay === 'cod' ? 'PLACE ORDER' : 'PAY ' + window.TK.formatINR(cart.totals.total)}</Button>
      </div>
      <aside className="tk-summary">
        <Eyebrow style={{ marginBottom: 0 }}>ORDER SUMMARY ({cart.count})</Eyebrow>
        <div>{cart.items.map((it) => <LineItem key={it.key} {...it} />)}</div>
        <OrderSummary {...cart.totals} couponCode={cart.coupon} />
      </aside>
    </form>
  );
}
function ConfirmPage({ go, order }) {
  const { Button, Eyebrow } = window.TK;
  return (
    <div className="tk-wrap tk-confirm">
      <Eyebrow style={{ color: 'var(--muted)' }}>ORDER {order ? order.id : ''}</Eyebrow>
      <h1>Thank you,<br /><em>{order ? order.name.split(' ')[0] : 'friend'}.</em></h1>
      <p>{order && order.pay === 'cod' ? 'Your order is confirmed. Please keep the exact amount ready on delivery.' : 'Payment received. Your order is confirmed.'} A confirmation is on its way to {order ? order.email : 'your inbox'}.</p>
      <div style={{ marginTop: 34 }}><Button onClick={go.home}>CONTINUE SHOPPING</Button></div>
    </div>
  );
}
Object.assign(window, { CheckoutPage, ConfirmPage });

function App() {
  const TK = window.TK; const D = window.TK_DATA;
  const { Announcement, SiteHeader, Footer, CartDrawer, LineItem, OrderSummary, Button } = TK;
  const saved = JSON.parse(localStorage.getItem('tk-kit-standalone') || '{}');
  const [route, setRoute] = React.useState({ page: 'home' });
  const [items, setItems] = React.useState(saved.items || []);
  const [wish, setWish] = React.useState(saved.wish || []);
  const [coupon, setCoupon] = React.useState(saved.coupon || null);
  const [couponMsg, setCouponMsg] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [order, setOrder] = React.useState(null);
  React.useEffect(() => { localStorage.setItem('tk-kit-standalone', JSON.stringify({ items, wish, coupon })); }, [items, wish, coupon]);
  const flash = (m) => { setToast(m); clearTimeout(window.__tkT); window.__tkT = setTimeout(() => setToast(null), 2200); };
  const top = () => window.scrollTo({ top: 0 });
  const go = {
    home: (e) => { e && e.preventDefault && e.preventDefault(); setRoute({ page: 'home' }); top(); },
    product: (id) => { setRoute({ page: 'product', id }); top(); },
    anchor: (hash) => (e) => {
      e && e.preventDefault && e.preventDefault();
      const scroll = () => { const el = document.querySelector(hash); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (hash === '#top' ? 200 : 20), behavior: 'smooth' }); };
      if (route.page !== 'home') { setRoute({ page: 'home' }); setTimeout(scroll, 60); } else scroll();
    },
  };
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const c = coupon && D.coupons[coupon];
  const discount = c ? Math.round(c.type === 'percent' ? subtotal * c.value / 100 : c.value) : 0;
  const shipping = subtotal - discount >= D.freeShippingOver || subtotal === 0 ? 0 : D.shippingFee;
  const totals = { subtotal, discount, shipping, freeOver: D.freeShippingOver, total: subtotal - discount + shipping };
  const count = items.reduce((s, i) => s + i.qty, 0);
  const add = (p, size, qty = 1) => {
    setItems((list) => { const key = p.id + '|' + size; const ex = list.find((i) => i.key === key);
      return ex ? list.map((i) => i.key === key ? { ...i, qty: i.qty + qty } : i) : [...list, { key, id: p.id, name: p.name, image: p.image, price: p.price, compareAt: p.compareAt, size, qty }]; });
    setOpen(true);
  };
  const cart = {
    items, wish, count, totals, coupon,
    add,
    quickAdd: (p) => { const s = p.sizes.find((x) => x.stock > 3) || p.sizes.find((x) => x.stock > 0); add(p, s.label, 1); },
    toggleWish: (id) => { setWish((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]); flash(wish.includes(id) ? 'REMOVED FROM WISHLIST' : 'SAVED TO WISHLIST'); },
    placeOrder: (info) => { setOrder({ ...info, id: '#TY' + Math.floor(10000 + Math.random() * 89999) }); setItems([]); setCoupon(null); setRoute({ page: 'confirm' }); top(); },
  };
  const applyCoupon = (e) => { e.preventDefault(); const v = e.target.elements.code.value.trim().toUpperCase(); if (D.coupons[v]) { setCoupon(v); setCouponMsg(''); } else setCouponMsg('That code isn’t valid.'); };
  const Page = { home: HomePage, product: ProductPage, checkout: CheckoutPage, confirm: ConfirmPage }[route.page] || HomePage;
  return (
    <div className="tk-site">
      <Announcement />
      <SiteHeader cartCount={count} onCart={() => setOpen(true)} onLogo={go.home} onNavigate={(h) => go.anchor(h)()} onWishlist={() => flash(wish.length + ' SAVED ITEMS')} onSearch={() => flash('SEARCH COMING SOON')} onAccount={() => flash('ACCOUNT')} />
      <main><Page {...route} go={go} cart={cart} order={order} /></main>
      <Footer onNavigate={(h) => go.anchor(h)()} />
      <CartDrawer open={open} onClose={() => setOpen(false)} count={count} footer={items.length > 0 && <>
        <form className="tk-coupon" onSubmit={applyCoupon}><input name="code" placeholder="COUPON CODE" aria-label="Coupon code" defaultValue={coupon || ''} /><button>APPLY</button></form>
        {couponMsg && <span style={{ fontSize: 9, color: 'var(--red)', letterSpacing: '.06em' }}>{couponMsg}</span>}
        <div style={{ height: 6 }} />
        <OrderSummary {...totals} couponCode={coupon} />
        <div style={{ height: 8 }} />
        <Button block onClick={() => { setOpen(false); setRoute({ page: 'checkout' }); top(); }}>CHECKOUT</Button>
      </>}>
        {items.length === 0
          ? <div style={{ padding: '60px 0', textAlign: 'center' }}><p style={{ fontSize: 13, marginBottom: 24 }}>Your bag is empty.</p><Button onClick={() => { setOpen(false); go.anchor('#shop')(); }}>SHOP THE DROP</Button></div>
          : items.map((it) => <LineItem key={it.key} {...it} onQty={(q) => setItems((l) => q < 1 ? l.filter((x) => x.key !== it.key) : l.map((x) => x.key === it.key ? { ...x, qty: q } : x))} onRemove={() => setItems((l) => l.filter((x) => x.key !== it.key))} />)}
      </CartDrawer>
      {toast && <div className="tk-toast" role="status">{toast}</div>}
    </div>
  );
}
window.App = App;
