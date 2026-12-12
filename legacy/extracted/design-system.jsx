// Lucide paths copied from the reference markup (lucide-react, stroke 2, round caps).
const PATHS = {
  menu: ['M4 5h16','M4 12h16','M4 19h16'],
  x: ['M18 6 6 18','m6 6 12 12'],
  search: [['circle',{cx:11,cy:11,r:8}],'m21 21-4.34-4.34'],
  user: [['circle',{cx:12,cy:8,r:5}],'M20 21a8 8 0 0 0-16 0'],
  heart: ['M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5'],
  bag: ['M16 10a4 4 0 0 1-8 0','M3.103 6.034h17.794','M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z'],
  'arrow-right': ['M5 12h14','m12 5 7 7-7 7'],
  plus: ['M5 12h14','M12 5v14'],
  minus: ['M5 12h14'],
  check: ['M20 6 9 17l-5-5'],
};
function Icon({ name, size = 19, strokeWidth = 2, className, style }) {
  const parts = PATHS[name] || [];
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} style={style}>
      {parts.map((p, i) => typeof p === 'string' ? <path key={i} d={p} /> : React.createElement(p[0], { key: i, ...p[1] }))}
    </svg>
  );
}


function Logo({ href = '#top', onClick, className = '', src = (window.__resources && window.__resources.logoImg) || '../../assets/logo-tayoki-junior.png' }) {
  return <a className={'tk-logo ' + className} href={href} onClick={onClick} aria-label="Tayoki Junior home"><img src={src} alt="TAYOKI JUNIOR" width="1685" height="374" /></a>;
}


const formatINR = (n) => '₹' + Number(n).toLocaleString('en-IN');
function Price({ price, compareAt, className = '' }) {
  const off = compareAt && compareAt > price ? Math.round((1 - price / compareAt) * 100) : 0;
  return (
    <div className={'tk-price ' + className}>
      <strong>{formatINR(price)}</strong>
      {off > 0 && <del>{formatINR(compareAt)}</del>}
      {off > 0 && <span>-{off}%</span>}
    </div>
  );
}



function Button({ variant = 'dark', block = false, arrow = true, href, children, className = '', ...rest }) {
  const cls = ['tk-button', 'tk-button-' + variant, block ? 'tk-button-block' : '', className].join(' ').trim();
  const inner = <>{children}{arrow && <Icon name="arrow-right" size={16} />}</>;
  return href ? <a className={cls} href={href} {...rest}>{inner}</a> : <button className={cls} {...rest}>{inner}</button>;
}



function TextLink({ href, children, arrow = true, className = '', ...rest }) {
  const inner = <>{children}{arrow && <Icon name="arrow-right" size={15} />}</>;
  return href ? <a className={'tk-text-link ' + className} href={href} {...rest}>{inner}</a> : <button className={'tk-text-link ' + className} {...rest}>{inner}</button>;
}


function Eyebrow({ children, className = '', style }) {
  return <p className={'tk-eyebrow ' + className} style={style}>{children}</p>;
}


function Announcement({ korean = '새로운 스타일', items = ['FREE SHIPPING ON ORDERS ABOVE ₹999', 'SHOP THE NEW DROP'] }) {
  return (
    <div className="tk-announcement">
      <span>{korean}</span> {items[0]} <span>•</span> {items[1]} <span>{korean}</span>
    </div>
  );
}




const DEFAULT_LINKS = [{ label: 'SHOP', href: '#shop' }, { label: 'NEW', href: '#new' }, { label: 'ABOUT', href: '#about' }];
function SiteHeader({ links = DEFAULT_LINKS, cartCount = 0, onNavigate, onCart, onSearch, onAccount, onWishlist, onLogo }) {
  const [open, setOpen] = React.useState(false);
  const go = (l) => (e) => { setOpen(false); if (onNavigate) { e.preventDefault(); onNavigate(l.href, l); } };
  return (
    <header className="tk-header">
      <button className="tk-mobile-menu" aria-label="Open menu" onClick={() => setOpen(true)}><Icon name="menu" size={20} /></button>
      <Logo href="#top" onClick={onLogo ? (e) => { e.preventDefault(); onLogo(); } : undefined} />
      <nav className={'tk-nav' + (open ? ' is-open' : '')} aria-label="Main navigation">
        <button className="tk-mobile-close" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="x" size={20} /></button>
        {links.map((l) => <a key={l.label} href={l.href} onClick={go(l)}>{l.label}</a>)}
      </nav>
      <div className="tk-header-actions">
        <button aria-label="Search" onClick={onSearch}><Icon name="search" /></button>
        <button aria-label="Account" className="tk-desktop-only" onClick={onAccount}><Icon name="user" /></button>
        <button aria-label="Wishlist" className="tk-desktop-only" onClick={onWishlist}><Icon name="heart" /></button>
        <button className="tk-bag" aria-label={'Cart, ' + cartCount + ' items'} onClick={onCart}><Icon name="bag" />{cartCount > 0 && <b>{cartCount}</b>}</button>
      </div>
    </header>
  );
}



const COLS = [
  { title: 'SHOP', links: [['All denim', '#shop'], ['New drop', '#new'], ['Our story', '#about']] },
  { title: 'HELP', links: [['Size guide', '#top'], ['Shipping', '#top'], ['Returns', '#top']] },
  { title: 'FOLLOW', links: [['Instagram', '#top'], ['Pinterest', '#top'], ['Contact', '#top']] },
];
function Footer({ tagline = 'Small fit. Big attitude.', columns = COLS, year = 2025, onNavigate }) {
  const click = (href) => onNavigate ? (e) => { e.preventDefault(); onNavigate(href); } : undefined;
  return (
    <footer className="tk-footer">
      <div className="tk-footer-brand"><Logo /><p>{tagline}</p></div>
      <div className="tk-footer-links">
        {columns.map((c) => (
          <div key={c.title}><p>{c.title}</p>{c.links.map(([t, h]) => <a key={t} href={h} onClick={click(h)}>{t}</a>)}</div>
        ))}
      </div>
      <div className="tk-footer-bottom"><span>© {year} TAYOKI</span><span>Made with care in India</span><span>Privacy · Terms</span></div>
    </footer>
  );
}





function Hero({ image, imageAlt = 'Child wearing relaxed Tayoki denim', eyebrow = 'TAYOKI / 01 — SEOUL EDITION', title = 'Small fit.', titleEm = 'Big attitude.', description = 'Everyday denim for little movers, made with room to be themselves.', primary = { label: 'SHOP THE DROP', href: '#shop' }, secondary = { label: 'EXPLORE', href: '#about' }, note = '편하게, 멋지게', noteSmall = 'COMFORTABLE, COOL', onPrimary, onSecondary, id = 'top' }) {
  return (
    <section className="tk-hero" id={id}>
      {image && <img className="tk-fill tk-hero-image" src={image} alt={imageAlt} />}
      <div className="tk-hero-copy">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}<br /><em>{titleEm}</em></h1>
        <p className="tk-hero-description">{description}</p>
        <div className="tk-hero-actions">
          {primary && <Button href={primary.href} onClick={onPrimary}>{primary.label}</Button>}
          {secondary && <TextLink href={secondary.href} onClick={onSecondary}>{secondary.label}</TextLink>}
        </div>
      </div>
      {note && <div className="tk-hero-note">{note}<br /><small>{noteSmall}</small></div>}
    </section>
  );
}




function SectionHeading({ eyebrow, title, link = { label: 'VIEW ALL', href: '#shop' }, onLink }) {
  return (
    <div className="tk-section-heading">
      <div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2></div>
      {link && <TextLink href={link.href} onClick={onLink}>{link.label}</TextLink>}
    </div>
  );
}




function DropSection({ image, imageAlt = 'Tayoki Seoul Edition campaign', eyebrow = '02 / NEW DROP', title = 'Seoul', titleEm = 'edition.', body = 'Easy shapes, soft denim and the kind of details they will want to wear on repeat.', cta = { label: 'SHOP THE EDIT', href: '#shop' }, mark = 'T / 02', onCta, id = 'new' }) {
  return (
    <section className="tk-drop-section tk-wrap" id={id}>
      <div className="tk-drop-image">{image && <img className="tk-fill" src={image} alt={imageAlt} />}</div>
      <div className="tk-drop-copy">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}<br /><em>{titleEm}</em></h2>
        <p>{body}</p>
        {cta && <Button variant="light" href={cta.href} onClick={onCta}>{cta.label}</Button>}
        <span className="tk-drop-mark">{mark}</span>
      </div>
    </section>
  );
}



function Statement({ eyebrow = 'OUR POINT OF VIEW', title = 'Made for little', titleEm = 'movements.', body = 'Clothes that keep up with growing minds and busy days. Thoughtfully designed in a palette that lets their personality do the talking.', id = 'about' }) {
  return (
    <section className="tk-statement tk-wrap" id={id}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}<br /><em>{titleEm}</em></h2>
      <p>{body}</p>
    </section>
  );
}



function Promo({ eyebrow = 'A LITTLE SOMETHING EXTRA', title = 'Welcome to', titleEm = 'the club.', offer = '10% OFF', offerNote = 'your first order', code = 'WELCOME10' }) {
  return (
    <section className="tk-promo">
      <div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}<br /><em>{titleEm}</em></h2></div>
      <div className="tk-promo-offer"><strong>{offer}</strong><p>{offerNote}</p><code>{code}</code></div>
    </section>
  );
}


const ITEMS = [['Easy returns', 'Simple, stress-free.'], ['Size support', 'We are here to help.'], ['Secure checkout', 'Shop with confidence.']];
function ServiceStrip({ items = ITEMS }) {
  return (
    <section className="tk-service-strip tk-wrap">
      {items.map(([t, s], i) => (
        <div key={t}><strong>{String(i + 1).padStart(2, '0')}</strong><span>{t}<br /><small>{s}</small></span></div>
      ))}
    </section>
  );
}




function Newsletter({ eyebrow = 'THE TAYOKI LETTER', title = 'Stay in the loop.', body = 'New drops, tiny surprises and good things for growing up.', onSubmit }) {
  const [done, setDone] = React.useState(false);
  const submit = (e) => { e.preventDefault(); const v = e.target.elements.email.value; onSubmit && onSubmit(v); setDone(true); };
  return (
    <section className="tk-newsletter tk-wrap">
      <div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2><p>{body}</p></div>
      <form onSubmit={submit}>
        {done ? <p className="tk-joined">You’re on the list. See you soon.</p> : <>
          <label htmlFor="tk-email">EMAIL ADDRESS</label>
          <div><input id="tk-email" name="email" type="email" placeholder="you@example.com" required /><button aria-label="Join newsletter"><Icon name="arrow-right" size={18} /></button></div>
        </>}
      </form>
    </section>
  );
}




function ProductCard({ name, subtitle, image, price, compareAt, badge, saved = false, onSave, onQuickAdd, onOpen }) {
  const stop = (fn) => (e) => { e.stopPropagation(); fn && fn(); };
  return (
    <article className="tk-product-card" onClick={onOpen}>
      <div className="tk-product-image">
        {image && <img className="tk-fill" src={image} alt={name} loading="lazy" />}
        <div className="tk-card-top">
          {badge && <span>{badge}</span>}
          <button aria-label={'Save ' + name} aria-pressed={saved} onClick={stop(onSave)}><Icon name="heart" size={18} /></button>
        </div>
        <button className="tk-quick-add" onClick={stop(onQuickAdd)}>QUICK ADD <Icon name="arrow-right" size={14} /></button>
      </div>
      <div className="tk-product-info">
        <h3>{name}</h3>
        <p>{subtitle}</p>
        <Price price={price} compareAt={compareAt} />
      </div>
    </article>
  );
}


function ProductGrid({ children, trimOnTablet = true }) {
  return <div className={'tk-product-grid' + (trimOnTablet ? ' tk-trim' : '')}>{children}</div>;
}



function QuantityStepper({ value = 1, min = 1, max = 10, onChange, small = false }) {
  return (
    <div className={'tk-qty' + (small ? ' tk-qty-sm' : '')}>
      <button aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange && onChange(value - 1)}><Icon name="minus" size={small ? 12 : 14} /></button>
      <output aria-live="polite">{value}</output>
      <button aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange && onChange(value + 1)}><Icon name="plus" size={small ? 12 : 14} /></button>
    </div>
  );
}


function SizeSelector({ sizes, value, onChange, lowStock = 3 }) {
  return (
    <div className="tk-size-grid" role="radiogroup" aria-label="Size">
      {sizes.map((s) => {
        const out = s.stock <= 0;
        return (
          <button key={s.label} className="tk-size" disabled={out} aria-pressed={value === s.label} onClick={() => onChange && onChange(s.label)}>
            {s.label}{!out && s.stock <= lowStock && <small>{s.stock} LEFT</small>}
          </button>
        );
      })}
    </div>
  );
}


function Field({ label, id, error, as = 'input', options = [], ...rest }) {
  const fid = id || 'f-' + String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div className="tk-field" data-invalid={!!error}>
      <label htmlFor={fid}>{label}</label>
      {as === 'select'
        ? <select id={fid} {...rest}>{options.map((o) => <option key={o}>{o}</option>)}</select>
        : <input id={fid} aria-invalid={!!error} {...rest} />}
      {error && <span className="tk-field-error">{error}</span>}
    </div>
  );
}


function ChoiceCard({ name, value, checked, onChange, title, note }) {
  return (
    <label className="tk-choice">
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange && onChange(value)} />
      <span>{title}{note && <small>{note}</small>}</span>
    </label>
  );
}




function LineItem({ name, image, size, price, compareAt, qty = 1, onQty, onRemove }) {
  return (
    <div className="tk-line-item">
      <div className="tk-li-img">{image && <img className="tk-fill" src={image} alt={name} />}</div>
      <div>
        <h4>{name}</h4>
        <p>Size {size}</p>
        {onQty ? <QuantityStepper small value={qty} onChange={onQty} /> : <p>Qty {qty}</p>}
        {onRemove && <div><button className="tk-remove" onClick={onRemove}>REMOVE</button></div>}
      </div>
      <Price price={price * qty} compareAt={compareAt ? compareAt * qty : undefined} />
    </div>
  );
}



function OrderSummary({ subtotal, discount = 0, shipping = 0, freeOver = 999, couponCode }) {
  const total = subtotal - discount + shipping;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="tk-sum-row"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
      {discount > 0 && <div className="tk-sum-row is-sale"><span>Discount{couponCode ? ' (' + couponCode + ')' : ''}</span><span>−{formatINR(discount)}</span></div>}
      <div className="tk-sum-row is-muted"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span></div>
      {shipping > 0 && <div className="tk-sum-row is-muted"><span style={{ fontSize: 10 }}>Free shipping on orders above {formatINR(freeOver)}</span></div>}
      <div className="tk-sum-row is-total"><span>Total</span><span>{formatINR(total)}</span></div>
    </div>
  );
}




function CartDrawer({ open, onClose, count = 0, children, footer }) {
  React.useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [open]);
  return (
    <>
      <div className={'tk-drawer-backdrop' + (open ? ' is-open' : '')} onClick={onClose} />
      <aside className={'tk-drawer' + (open ? ' is-open' : '')} aria-hidden={!open} aria-label="Shopping bag">
        <div className="tk-drawer-head"><span>YOUR BAG ({count})</span><button aria-label="Close bag" onClick={onClose}><Icon name="x" size={20} /></button></div>
        <div className="tk-drawer-body">{children}</div>
        {footer && <div className="tk-drawer-foot">{footer}</div>}
      </aside>
    </>
  );
}
