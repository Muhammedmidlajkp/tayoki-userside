(function(){
window.TK_DATA = (() => {
  const AGES = ['2–3Y','3–4Y','4–5Y','5–6Y','6–7Y','7–8Y','8–9Y','9–10Y','10–11Y','11–12Y','12–13Y','13–14Y'];
  const stock = (arr) => AGES.map((label, i) => ({ label, stock: arr[i] }));
  const R = window.__resources || {}; const IMG = '../../assets/';
  const products = [
    { id: 'baggy-denim', name: 'Tayoki Baggy Denim', subtitle: 'Relaxed fit · Indigo wash', image: R.denimImg || IMG + 'tayoki-denim.png', price: 1499, compareAt: 1999, badge: 'BESTSELLER', sku: 'TY-BD-IND', sizes: stock([4,6,8,2,9,5,0,7,3,6,1,4]),
      description: 'Our everyday baggy jean in a mid indigo wash. Elasticated back waist, five pockets and a relaxed straight leg with room to move.' },
    { id: 'seoul-cargo', name: 'Seoul Cargo Pants', subtitle: 'Everyday fit · Olive grey', image: R.cargoImg || IMG + 'tayoki-cargo.png', price: 1299, compareAt: 1699, badge: 'NEW', sku: 'TY-SC-OLV', sizes: stock([5,5,3,0,6,8,4,2,6,0,3,5]),
      description: 'Soft cotton twill cargos with deep utility pockets and an easy pull-on waist. Made for climbing, running and everything in between.' },
    { id: 'cloud-wash', name: 'Cloud Wash Jeans', subtitle: 'Soft denim · Light blue', image: R.denimImg || IMG + 'tayoki-denim.png', price: 1599, compareAt: 2099, sku: 'TY-CW-LBL', sizes: stock([2,4,6,6,3,0,5,7,2,4,0,2]),
      description: 'A light, cloud-washed denim with a brushed softness. Relaxed through the leg, tapered slightly at the ankle.' },
    { id: 'daily-utility', name: 'Daily Utility Trousers', subtitle: 'Straight fit · Stone', image: R.cargoImg || IMG + 'tayoki-cargo.png', price: 1199, sku: 'TY-DU-STN', sizes: stock([6,6,6,5,4,3,2,1,0,4,4,4]),
      description: 'Clean straight-leg trousers in a washed stone cotton. The pair that goes with everything.' },
  ];
  const coupons = { WELCOME10: { type: 'percent', value: 10, min: 0 } };
  return { products, coupons, AGES, campaign: R.heroImg || IMG + 'tayoki-hero.png', freeShippingOver: 999, shippingFee: 99 };
})();

var T=function(s){return Babel.transform(s,{presets:['react']}).code;};
window.TK=new Function('React',T(document.getElementById('tk-ds-src').textContent)+'\nreturn {Icon,Logo,formatINR,Price,Button,TextLink,Eyebrow,Announcement,SiteHeader,Footer,Hero,SectionHeading,DropSection,Statement,Promo,ServiceStrip,Newsletter,ProductCard,ProductGrid,QuantityStepper,SizeSelector,Field,ChoiceCard,LineItem,OrderSummary,CartDrawer};')(React);
new Function(T(document.getElementById('tk-kit-src').textContent))();
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(window.App));
})();
