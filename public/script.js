// NEXBAZAAR Vanilla JS Interactive Logic

const listingsData = [
  {
    id: 'prop-1',
    title: { en: "The Crest Global Luxury 4BHK Duplex Penthouse", hi: "द क्रेस्ट ग्लोबल लक्जरी 4बीएचके डुप्लेक्स पेंटहाउस" },
    category: 'property',
    subCategory: 'Residential',
    price: 45000000,
    priceFormatted: "₹4.5 Cr",
    location: "DLF Phase 5, Gurugram",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    verified: true,
    description: { en: "Ultra-luxury penthouse featuring Italian marble flooring, private rooftop pool, and panoramic skyline views.", hi: "इतालवी संगमरमर के फर्श, निजी छत के पूल के साथ अल्ट्रा-लक्जरी पेंटहाउस।" }
  },
  {
    id: 'prod-1',
    title: { en: "Handcrafted Pure Brass Sculpture & Italian Leather Briefcase", hi: "हस्तनिर्मित शुद्ध पीतल की मूर्ति और इतालवी लेदर ब्रीफकेस" },
    category: 'products',
    subCategory: 'Artisanal & Luxury',
    price: 24500,
    priceFormatted: "₹24,500",
    location: "Connaught Place, New Delhi",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop",
    verified: true,
    description: { en: "Exquisite combo set of handcrafted brass sculpture and full-grain executive leather briefcase.", hi: "हस्तनिर्मित पीतल की मूर्ति और कार्यकारी चमड़े के ब्रीफकेस का उत्तम कॉम्बो।" }
  },
  {
    id: 'const-1',
    title: { en: "Fe550D Grade TMT Steel Rebars & OPC 53 Cement Bulk Bundle", hi: "Fe550D ग्रेड टीएमटी स्टील रीबर्स और ओपीसी 53 सीमेंट थोक बंडल" },
    category: 'construction',
    subCategory: 'Building Materials',
    price: 385000,
    priceFormatted: "₹3,85,000",
    location: "Okhla Industrial Area, New Delhi",
    image: "https://images.unsplash.com/photo-1541888946425-d0fbb18f15f6?q=80&w=800&auto=format&fit=crop",
    verified: true,
    description: { en: "Commercial bulk package containing 10 metric tons of Fe550D TMT bars and 400 bags of OPC 53 cement.", hi: "10 टन Fe550D टीएमटी बार और 400 बैग सीमेंट का थोक पैकेज।" }
  },
  {
    id: 'serv-1',
    title: { en: "International Corporate Legal & Cross-Border Tax Advisory", hi: "अंतर्राष्ट्रीय कॉर्पोरेट कानूनी और सीमा पार कर सलाहकार" },
    category: 'services',
    subCategory: 'Financial & Legal',
    price: 50000,
    priceFormatted: "₹50,000 / yr",
    location: "Bandra Kurla Complex, Mumbai",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    verified: true,
    description: { en: "Annual retainer covering cross-border M&A, international tax optimization, and trademark registrations.", hi: "सीमा पार विलय और अधिग्रहण और अंतर्राष्ट्रीय कर अनुकूलन को कवर करने वाला रिटेनर।" }
  },
  {
    id: 'dig-1',
    title: { en: "CloudScale Enterprise SaaS ERP & Global Analytics Suite", hi: "क्लाउडस्केल एंटरप्राइज़ सास ईआरपी और ग्लोबल एनालिटिक्स सूट" },
    category: 'digital',
    subCategory: 'Software & Cloud',
    price: 125000,
    priceFormatted: "₹1,25,000",
    location: "Cyber City, Hyderabad",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    verified: true,
    description: { en: "Complete multi-tenant ERP software suite with real-time financial dashboards and AWS deployment.", hi: "वास्तविक समय के वित्तीय डैशबोर्ड के साथ पूर्ण मल्टी-टेनेंट ईआरपी सॉफ्टवेयर सूट।" }
  },
  {
    id: 'prop-2',
    title: { en: "Grade-A International IT Park Commercial Office Space", hi: "ग्रेड-ए इंटरनेशनल आईटी पार्क कमर्शियल ऑफिस स्पेस" },
    category: 'property',
    subCategory: 'Commercial',
    price: 85000000,
    priceFormatted: "₹8.5 Cr",
    location: "Whitefield, Bengaluru",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    verified: true,
    description: { en: "Ready-to-move Grade-A furnished office floor with 150 workstations and acoustic conference rooms.", hi: "150 वर्कस्टेशन और कॉन्फ्रेंस रूम के साथ रेडी-टू-मूव कार्यालय तल।" }
  }
];

let currentLang = 'en';
let currentCategory = 'all';
let cart = [];

const translations = {
  en: {
    brandTitle: "NEXBAZAAR",
    brandSub: "International B2B",
    searchPlaceholder: "Search properties, luxury goods, construction, advisory, digital assets...",
    heroTitle: "Global Standard Professional & Commercial Marketplace",
    heroDesc: "Discover elite verified real estate, artisanal international goods, industrial construction materials, expert advisory, and enterprise digital solutions.",
    exploreBtn: "Explore Marketplace",
    aiValBtn: "✨ AI Market Valuer",
    catTitle: "Curated Professional Categories",
    listingsTitle: "Featured International Listings",
    sellBtn: "Post Free Ad",
    addToCart: "Add to Cart"
  },
  hi: {
    brandTitle: "नेक्सबाज़ार",
    brandSub: "अंतर्राष्ट्रीय बी2बी",
    searchPlaceholder: "प्रॉपर्टी, लक्जरी सामान, निर्माण, सलाहकार, डिजिटल संपत्ति खोजें...",
    heroTitle: "वैश्विक मानक व्यावसायिक और वाणिज्यिक बाज़ार",
    heroDesc: "कुलीन सत्यापित रियल एस्टेट, कलात्मक अंतरराष्ट्रीय सामान, औद्योगिक निर्माण सामग्री, विशेषज्ञ सलाहकार और डिजिटल समाधान खोजें।",
    exploreBtn: "मार्केटप्लेस देखें",
    aiValBtn: "✨ एआई मार्केट वैल्यूअर",
    catTitle: "क्यूरेटेड व्यावसायिक श्रेणियां",
    listingsTitle: "विशेष अंतर्राष्ट्रीय लिस्टिंग",
    sellBtn: "विज्ञापन पोस्ट करें",
    addToCart: "कार्ट में जोड़ें"
  }
};

function renderListings() {
  const grid = document.getElementById('listings-grid');
  if (!grid) return;

  const filtered = listingsData.filter(item => {
    const matchesCat = currentCategory === 'all' || item.category === currentCategory;
    const query = document.getElementById('search-input')?.value.toLowerCase() || '';
    const matchesSearch = item.title.en.toLowerCase().includes(query) ||
                          item.title.hi.toLowerCase().includes(query) ||
                          item.location.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-3xl p-16 text-center border border-slate-200 shadow-sm"><p class="text-lg font-bold text-slate-800">No international listings found.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="group bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between">
      <div>
        <div class="relative aspect-[4/3] bg-slate-100 overflow-hidden">
          <img src="${item.image}" alt="${item.title.en}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
          ${item.verified ? '<div class="absolute top-4 left-4"><span class="px-3 py-1 bg-slate-950/90 text-amber-400 text-xs font-bold rounded-full flex items-center gap-1 shadow-md">🛡️ Global Verified</span></div>' : ''}
        </div>
        <div class="p-6">
          <div class="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span class="uppercase tracking-wider font-bold text-[#990000]">${item.subCategory}</span>
            <span class="font-medium">📍 ${item.location}</span>
          </div>
          <h3 class="font-extrabold text-slate-900 text-lg line-clamp-1 group-hover:text-[#990000] transition-colors">${item.title[currentLang]}</h3>
          <p class="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">${item.description[currentLang]}</p>
        </div>
      </div>
      <div class="p-6 pt-0 mt-auto border-t border-slate-100 flex items-center justify-between pt-5">
        <div>
          <p class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Escrow Price</p>
          <p class="text-xl font-black text-slate-900 tabular-nums">${item.priceFormatted}</p>
        </div>
        <button onclick="addToCart('${item.id}')" class="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-xl text-xs transition-all shadow-md">
          ${translations[currentLang].addToCart}
        </button>
      </div>
    </div>
  `).join('');
}

function filterCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(btn => {
    if(btn.dataset.cat === cat) {
      btn.className = "cat-btn text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5";
    } else {
      btn.className = "cat-btn hover:text-amber-300 transition-colors";
    }
  });
  renderListings();
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  document.getElementById('lang-text').innerText = currentLang === 'en' ? 'हिन्दी' : 'English';
  
  const tr = translations[currentLang];
  document.getElementById('brand-title').innerText = tr.brandTitle;
  document.getElementById('brand-subtitle').innerText = tr.brandSub;
  document.getElementById('search-input').placeholder = tr.searchPlaceholder;
  document.getElementById('hero-title').innerText = tr.heroTitle;
  document.getElementById('hero-desc').innerText = tr.heroDesc;
  document.getElementById('explore-btn').innerText = tr.exploreBtn;
  document.getElementById('ai-val-btn').innerText = tr.aiValBtn;
  document.getElementById('cat-section-title').innerText = tr.catTitle;
  document.getElementById('listings-title').innerText = tr.listingsTitle;
  document.getElementById('sell-btn-text').innerText = tr.sellBtn;
  
  renderListings();
}

function addToCart(id) {
  const item = listingsData.find(i => i.id === id);
  if (item && !cart.some(c => c.id === id)) {
    cart.push(item);
    updateCartUI();
    toggleCart();
  }
}

function updateCartUI() {
  document.getElementById('cart-badge').innerText = cart.length;
  document.getElementById('cart-count').innerText = cart.length;
  const container = document.getElementById('cart-items-container');
  const totalPriceEl = document.getElementById('cart-total-price');
  
  if (cart.length === 0) {
    container.innerHTML = `<div class="text-center py-20"><p class="font-bold text-slate-700">Your cart is empty</p></div>`;
    totalPriceEl.innerText = '₹0';
    return;
  }

  let total = 0;
  container.innerHTML = cart.map((item, idx) => {
    total += item.price;
    return `
      <div class="flex gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50/50 items-center">
        <img src="${item.image}" class="w-16 h-16 object-cover rounded-xl">
        <div class="flex-1">
          <h4 class="font-bold text-sm text-slate-900 line-clamp-1">${item.title[currentLang]}</h4>
          <p class="text-xs font-black text-[#990000] mt-1">${item.priceFormatted}</p>
        </div>
        <button onclick="removeFromCart(${idx})" class="text-slate-400 hover:text-red-600">🗑️</button>
      </div>
    `;
  }).join('');

  totalPriceEl.innerText = '₹' + total.toLocaleString('en-IN');
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  updateCartUI();
}

function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.toggle('hidden');
  drawer.classList.toggle('flex');
}

function checkoutCart() {
  alert('Order placed successfully! Secure escrow order ID: #NX-' + Math.floor(100000 + Math.random() * 900000));
  cart = [];
  updateCartUI();
  toggleCart();
}

function openPostAdModal() {
  document.getElementById('post-ad-modal').classList.remove('hidden');
  document.getElementById('post-ad-modal').classList.add('flex');
}

function closePostAdModal() {
  document.getElementById('post-ad-modal').classList.add('hidden');
  document.getElementById('post-ad-modal').classList.remove('flex');
}

function handlePostAd(e) {
  e.preventDefault();
  const title = document.getElementById('ad-title').value;
  const cat = document.getElementById('ad-cat').value;
  const price = Number(document.getElementById('ad-price').value);
  const loc = document.getElementById('ad-loc').value || 'Delhi NCR';
  const desc = document.getElementById('ad-desc').value || title;

  const newItem = {
    id: 'custom-' + Date.now(),
    title: { en: title, hi: title },
    category: cat,
    subCategory: 'Custom Professional',
    price: price,
    priceFormatted: '₹' + price.toLocaleString('en-IN'),
    location: loc,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    verified: true,
    description: { en: desc, hi: desc }
  };

  listingsData.unshift(newItem);
  closePostAdModal();
  renderListings();
  alert('Listing published successfully!');
}

function openAiModal() {
  document.getElementById('ai-modal').classList.remove('hidden');
  document.getElementById('ai-modal').classList.add('flex');
}

function closeAiModal() {
  document.getElementById('ai-modal').classList.add('hidden');
  document.getElementById('ai-modal').classList.remove('flex');
}

function runAiValuation() {
  const prompt = document.getElementById('ai-prompt').value;
  if (!prompt) return;
  const resBox = document.getElementById('ai-result-box');
  const resText = document.getElementById('ai-result-text');
  resBox.classList.remove('hidden');
  resText.innerText = `NexAI Analysis for "${prompt}": Estimated fair market valuation is ₹45,00,000 - ₹62,00,000 with 94% buyer liquidity index and verified escrow compliance.`;
}

document.getElementById('search-input')?.addEventListener('input', () => {
  renderListings();
});

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
  renderListings();
});
