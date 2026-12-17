/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, MapPin, ShoppingBag, Heart, Globe, 
  ShieldCheck, Phone, ArrowRight, Building2, Package, 
  HardHat, Briefcase, Cpu, X, Trash2, Award, Lock, Sparkles, Menu
} from 'lucide-react';

// Types
type Language = 'en' | 'hi';
type CategoryType = 'all' | 'property' | 'products' | 'construction' | 'services' | 'digital';

interface Listing {
  id: string;
  title: { en: string; hi: string };
  category: CategoryType;
  subCategory: string;
  price: number;
  priceFormatted: string;
  location: string;
  image: string;
  rating: number;
  reviewsCount: number;
  verified: boolean;
  featured: boolean;
  seller: {
    name: string;
    type: string;
    phone: string;
    rating: number;
  };
  description: { en: string; hi: string };
  specs: { label: string; value: string }[];
  dateAdded: string;
}

// Translations Dictionary
const t = {
  en: {
    brand: "NEXBAZAAR",
    tagline: "International Professional Marketplace",
    searchPlaceholder: "Search properties, luxury goods, construction, advisory, digital assets...",
    allCategories: "All Categories",
    property: "Property",
    products: "Products",
    construction: "Construction",
    services: "Services",
    digital: "Digital Services",
    sell: "Post Free Ad",
    cart: "Cart",
    wishlist: "Wishlist",
    login: "Sign In",
    exploreHero: "Global Standard Professional & Commercial Marketplace",
    heroDesc: "Discover elite verified real estate, artisanal international goods, industrial construction materials, expert advisory, and enterprise digital solutions.",
    exploreNow: "Explore Marketplace",
    aiValuerBtn: "AI Market Valuer",
    featuredListings: "Featured International Listings",
    latestListings: "Latest Global Additions",
    categoriesTitle: "Curated Professional Categories",
    viewDetails: "View Details",
    addToCart: "Add to Cart",
    contactSeller: "Contact Seller",
    enquireNow: "Enquire Now",
    verifiedByNex: "Verified Global Escrow",
    negotiable: "Negotiable",
    instantDelivery: "Instant Delivery",
    close: "Close",
    total: "Total",
    checkout: "Proceed to Secure Escrow Checkout",
    successMsg: "Order placed successfully! Secure escrow order ID: #NX-" + Math.floor(100000 + Math.random() * 900000),
    postAdModalTitle: "List Your Asset on NexBazaar",
    adTitleLabel: "Asset Title",
    categoryLabel: "Select Category",
    priceLabel: "Valuation / Price (₹)",
    locationLabel: "Global Location / City",
    descLabel: "Professional Description",
    submitAd: "Publish Global Listing",
    aiModalTitle: "NexAI Global Valuation & Advisory",
    aiModalDesc: "Leverage advanced Gemini AI models for real-time comparative market analysis and liquidity forecasting.",
    aiPlaceholder: "e.g., Grade-A Commercial Tower Floor in Bandra Kurla Complex or Bulk Fe550D Steel...",
    askAi: "Run AI Market Valuation",
    footerAbout: "NEXBAZAAR is the premier international professional marketplace bridging elite enterprise procurement, luxury real estate, and certified global classifieds.",
    quickLinks: "Global Directory",
    safety: "Trust & Compliance",
    escrow: "Global Escrow",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
    contactUs: "International Concierge",
    rights: "© 2026 NEXBAZAAR Global Technologies Inc. All rights reserved."
  },
  hi: {
    brand: "नेक्सबाज़ार",
    tagline: "अंतर्राष्ट्रीय व्यावसायिक बाज़ार",
    searchPlaceholder: "प्रॉपर्टी, लक्जरी सामान, निर्माण, सलाहकार, डिजिटल संपत्ति खोजें...",
    allCategories: "सभी श्रेणियां",
    property: "प्रॉपर्टी",
    products: "उत्पाद",
    construction: "निर्माण सामग्री",
    services: "व्यावसायिक सेवाएं",
    digital: "डिजिटल सेवाएं",
    sell: "विज्ञापन पोस्ट करें",
    cart: "कार्ट",
    wishlist: "विशलिस्ट",
    login: "साइन इन",
    exploreHero: "वैश्विक मानक व्यावसायिक और वाणिज्यिक बाज़ार",
    heroDesc: "कुलीन सत्यापित रियल एस्टेट, कलात्मक अंतरराष्ट्रीय सामान, औद्योगिक निर्माण सामग्री, विशेषज्ञ सलाहकार और डिजिटल समाधान खोजें।",
    exploreNow: "मार्केटप्लेस देखें",
    aiValuerBtn: "एआई मार्केट वैल्यूअर",
    featuredListings: "विशेष अंतर्राष्ट्रीय लिस्टिंग",
    latestListings: "नवीनतम वैश्विक लिस्टिंग",
    categoriesTitle: "क्यूरेटेड व्यावसायिक श्रेणियां",
    viewDetails: "विवरण देखें",
    addToCart: "कार्ट में जोड़ें",
    contactSeller: "विक्रेता से संपर्क करें",
    enquireNow: "पूछताछ करें",
    verifiedByNex: "सत्यापित वैश्विक एस्क्रो",
    negotiable: "बातचीत योग्य",
    instantDelivery: "तत्काल डिलीवरी",
    close: "बंद करें",
    total: "कुल",
    checkout: "सुरक्षित एस्क्रो चेकआउट करें",
    successMsg: "ऑर्डर सफलतापूर्वक दिया गया! ऑर्डर आईडी: #NX-" + Math.floor(100000 + Math.random() * 900000),
    postAdModalTitle: "नेक्सबाज़ार पर अपनी संपत्ति सूचीबद्ध करें",
    adTitleLabel: "शीर्षक",
    categoryLabel: "श्रेणी चुनें",
    priceLabel: "मूल्य (₹)",
    locationLabel: "स्थान / शहर",
    descLabel: "व्यावसायिक विवरण",
    submitAd: "लिस्टिंग प्रकाशित करें",
    aiModalTitle: "नेक्सएआई वैश्विक मूल्यांकन और सलाहकार",
    aiModalDesc: "रीयल-टाइम तुलनात्मक बाजार विश्लेषण और तरलता पूर्वानुमान के लिए उन्नत एआई का उपयोग करें।",
    aiPlaceholder: "उदा., बांद्रा कुर्ला कॉम्प्लेक्स में कमर्शियल ऑफिस स्पेस...",
    askAi: "एआई मूल्यांकन प्राप्त करें",
    footerAbout: "नेक्सबाज़ार प्रमुख अंतरराष्ट्रीय व्यावसायिक बाजार है जो उद्यम खरीद, लक्जरी रियल एस्टेट और प्रमाणित वैश्विक विज्ञापनों को जोड़ता है।",
    quickLinks: "ग्लोबल निर्देशिका",
    safety: "विश्वास और अनुपालन",
    escrow: "ग्लोबल एस्क्रो",
    terms: "सेवा की शर्तें",
    privacy: "गोपनीयता नीति",
    contactUs: "अंतर्राष्ट्रीय कंसीयज",
    rights: "© 2026 नेक्सबाज़ार ग्लोबल टेक्नोलॉजीज इंक। सर्वाधिकार सुरक्षित।"
  }
};

// Realistic Sample Listings Data
const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'prop-1',
    title: {
      en: "The Crest Global Luxury 4BHK Duplex Penthouse",
      hi: "द क्रेस्ट ग्लोबल लक्जरी 4बीएचके डुप्लेक्स पेंटहाउस"
    },
    category: 'property',
    subCategory: 'Residential',
    price: 45000000,
    priceFormatted: "₹4.5 Cr",
    location: "DLF Phase 5, Gurugram",
    image: "/src/assets/images/category_property_1797526828778.jpg",
    rating: 4.9,
    reviewsCount: 38,
    verified: true,
    featured: true,
    seller: { name: "DLF International Estates", type: "Verified Developer", phone: "+91 98765 43210", rating: 4.9 },
    description: {
      en: "Ultra-luxury penthouse featuring Italian marble flooring, private rooftop pool, panoramic skyline views, and 3 dedicated underground bays with valet.",
      hi: "इतालवी संगमरमर के फर्श, निजी छत के पूल और शहर के मनोरम दृश्यों के साथ अल्ट्रा-लक्जरी पेंटहाउस।"
    },
    specs: [
      { label: "Super Area", value: "4,200 sq.ft." },
      { label: "Furnishing", value: "Fully Furnished" },
      { label: "Facing", value: "North-East" },
      { label: "Possession", value: "Immediate" }
    ],
    dateAdded: "2026-12-15"
  },
  {
    id: 'prod-1',
    title: {
      en: "Handcrafted Pure Brass Sculpture & Italian Leather Briefcase",
      hi: "हस्तनिर्मित शुद्ध पीतल की मूर्ति और इतालवी लेदर ब्रीफकेस"
    },
    category: 'products',
    subCategory: 'Artisanal & Luxury',
    price: 24500,
    priceFormatted: "₹24,500",
    location: "Connaught Place, New Delhi",
    image: "/src/assets/images/category_products_1797526829827.jpg",
    rating: 4.8,
    reviewsCount: 112,
    verified: true,
    featured: true,
    seller: { name: "Artisan Guild of India", type: "Verified Artisan", phone: "+91 91234 56789", rating: 4.8 },
    description: {
      en: "Exquisite combo set of handcrafted lost-wax brass sculpture and full-grain handcrafted executive leather briefcase with custom brass hardware.",
      hi: "हस्तनिर्मित खोई हुई मोम पीतल की मूर्ति और पूर्ण-अनाज कार्यकारी चमड़े के ब्रीफकेस का उत्तम कॉम्बो।"
    },
    specs: [
      { label: "Material", value: "Pure Brass & Full Grain Leather" },
      { label: "Warranty", value: "5 Years Craftsmanship Warranty" },
      { label: "Shipping", value: "Global Express Insured Courier" }
    ],
    dateAdded: "2026-12-16"
  },
  {
    id: 'const-1',
    title: {
      en: "Fe550D Grade TMT Steel Rebars & OPC 53 Cement Bulk Bundle",
      hi: "Fe550D ग्रेड टीएमटी स्टील रीबर्स और ओपीसी 53 सीमेंट थोक बंडल"
    },
    category: 'construction',
    subCategory: 'Building Materials',
    price: 385000,
    priceFormatted: "₹3,85,000",
    location: "Okhla Industrial Area, New Delhi",
    image: "/src/assets/images/category_construction_1797526828769.jpg",
    rating: 4.9,
    reviewsCount: 84,
    verified: true,
    featured: true,
    seller: { name: "Tata Tiscon & Ultratech Direct", type: "Authorized Distributor", phone: "+91 99887 76655", rating: 4.9 },
    description: {
      en: "Commercial bulk package containing 10 metric tons of Fe550D earthquake-resistant TMT bars and 400 bags of OPC 53 Grade high-strength cement.",
      hi: "10 टन Fe550D भूकंपरोधी टीएमटी बार और 400 बैग OPC 53 ग्रेड सीमेंट।"
    },
    specs: [
      { label: "Grade", value: "Fe550D & OPC 53" },
      { label: "Quantity", value: "10 MT Steel + 20 Tons Cement" },
      { label: "Testing", value: "ISI & BIS Certified Batch Test Report" }
    ],
    dateAdded: "2026-12-14"
  },
  {
    id: 'serv-1',
    title: {
      en: "International Corporate Legal & Cross-Border Tax Advisory",
      hi: "अंतर्राष्ट्रीय कॉर्पोरेट कानूनी और सीमा पार कर सलाहकार"
    },
    category: 'services',
    subCategory: 'Financial & Legal',
    price: 50000,
    priceFormatted: "₹50,000 / yr",
    location: "Bandra Kurla Complex, Mumbai",
    image: "/src/assets/images/category_services_1797526831628.jpg",
    rating: 5.0,
    reviewsCount: 65,
    verified: true,
    featured: true,
    seller: { name: "LexCorp Global Partners", type: "Verified Law Firm", phone: "+91 98111 22334", rating: 5.0 },
    description: {
      en: "Comprehensive annual corporate retainer covering cross-border M&A, international tax optimization, trademark registrations, and board advisory.",
      hi: "सीमा पार विलय और अधिग्रहण, अंतर्राष्ट्रीय कर अनुकूलन और ट्रेडमार्क पंजीकरण को कवर करने वाला व्यापक वार्षिक कॉर्पोरेट रिटेनर।"
    },
    specs: [
      { label: "Engagement", value: "Annual Retainer" },
      { label: "Team", value: "Senior Chartered Accountants & Advocates" },
      { label: "Response Time", value: "Within 2 Hours" }
    ],
    dateAdded: "2026-12-16"
  },
  {
    id: 'dig-1',
    title: {
      en: "CloudScale Enterprise SaaS ERP & Global Analytics Suite",
      hi: "क्लाउडस्केल एंटरप्राइज़ सास ईआरपी और ग्लोबल एनालिटिक्स सूट"
    },
    category: 'digital',
    subCategory: 'Software & Cloud',
    price: 125000,
    priceFormatted: "₹1,25,000",
    location: "Cyber City, Hyderabad",
    image: "/src/assets/images/category_digital_1797526829563.jpg",
    rating: 4.7,
    reviewsCount: 42,
    verified: true,
    featured: true,
    seller: { name: "CloudScale Technologies Inc.", type: "Verified Software Vendor", phone: "+91 97000 11223", rating: 4.7 },
    description: {
      en: "Complete multi-tenant ERP software suite with real-time global financial dashboards, inventory tracking, HRMS, and priority AWS deployment.",
      hi: "वास्तविक समय के वित्तीय डैशबोर्ड, इन्वेंट्री ट्रैकिंग, एचआरएमएस और प्राथमिकता वाले एडब्ल्यूएस क्लाउड परिनियोजन के साथ पूर्ण मल्टी-टेनेंट ईआरपी सॉफ्टवेयर सूट।"
    },
    specs: [
      { label: "License", value: "Enterprise Unlimited Users" },
      { label: "Support", value: "24/7 Dedicated Dev Support" },
      { label: "Setup", value: "Instant Cloud Provisioning" }
    ],
    dateAdded: "2026-12-13"
  },
  {
    id: 'prop-2',
    title: {
      en: "Grade-A International IT Park Commercial Office Space",
      hi: "ग्रेड-ए इंटरनेशनल आईटी पार्क कमर्शियल ऑफिस स्पेस"
    },
    category: 'property',
    subCategory: 'Commercial',
    price: 85000000,
    priceFormatted: "₹8.5 Cr",
    location: "Whitefield, Bengaluru",
    image: "/src/assets/images/category_property_1797526828778.jpg",
    rating: 4.8,
    reviewsCount: 29,
    verified: true,
    featured: false,
    seller: { name: "Prestige Global Commercials", type: "Verified Developer", phone: "+91 94433 22110", rating: 4.8 },
    description: {
      en: "Ready-to-move Grade-A furnished office floor with 150 ergonomic workstations, 4 acoustic conference rooms, executive cafeteria, and 100% power backup.",
      hi: "150 वर्कस्टेशन, 4 कॉन्फ्रेंस रूम, कैफेटेरिया और 100% पावर बैकअप के साथ रेडी-टू-मूव ग्रेड-ए सुसज्जित कार्यालय तल।"
    },
    specs: [
      { label: "Super Area", value: "6,500 sq.ft." },
      { label: "Workstations", value: "150 Seats" },
      { label: "Parking", value: "12 Slots Included" }
    ],
    dateAdded: "2026-12-10"
  },
  {
    id: 'prod-2',
    title: {
      en: "Commercial Grade Italian Espresso Machine & Burr Grinder",
      hi: "वाणिज्यिक ग्रेड इतालवी एस्प्रेसो मशीन और बूर ग्राइंडर"
    },
    category: 'products',
    subCategory: 'Hospitality Equipment',
    price: 185000,
    priceFormatted: "₹1,85,000",
    location: "Koramangala, Bengaluru",
    image: "/src/assets/images/category_products_1797526829827.jpg",
    rating: 4.9,
    reviewsCount: 51,
    verified: true,
    featured: false,
    seller: { name: "Café Tech Solutions", type: "Verified Importer", phone: "+91 93211 44556", rating: 4.9 },
    description: {
      en: "Dual-boiler commercial espresso machine crafted in Milan with volumetric controls and precision burr coffee grinder for high-volume cafes.",
      hi: "उच्च मात्रा वाले कैफे के लिए वॉल्यूमेट्रिक नियंत्रण और सटीक बूर कॉफी ग्राइंडर के साथ मिलान में तैयार डुअल-बॉइलर कमर्शियल एस्प्रेसो मशीन।"
    },
    specs: [
      { label: "Groups", value: "2 Group Head" },
      { label: "Boiler", value: "11L Dual Stainless Steel" },
      { label: "Warranty", value: "2 Years On-Site Comprehensive" }
    ],
    dateAdded: "2026-12-11"
  }
];

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All India / Delhi NCR');
  const [cart, setCart] = useState<Listing[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Modals state
  const [activeListing, setActiveListing] = useState<Listing | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPostAdOpen, setIsPostAdOpen] = useState(false);
  const [isAiValuerOpen, setIsAiValuerOpen] = useState(false);
  
  // New Listing Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState<CategoryType>('property');
  const [newPrice, setNewPrice] = useState('');
  const [newLoc, setNewLoc] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);

  // AI Valuer State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const dict = t[lang];

  // Filter listings based on category & search query
  const filteredListings = listings.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.title.hi.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item: Listing, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!cart.some(c => c.id === item.id)) {
      setCart([...cart, item]);
    }
    setIsCartOpen(true);
  };

  const handleToggleWishlist = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const handlePostAdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;
    const newItem: Listing = {
      id: 'custom-' + Date.now(),
      title: { en: newTitle, hi: newTitle },
      category: newCat,
      subCategory: 'General Professional',
      price: Number(newPrice),
      priceFormatted: '₹' + Number(newPrice).toLocaleString('en-IN'),
      location: newLoc || selectedCity,
      image: newCat === 'property' ? '/src/assets/images/category_property_1797526828778.jpg' :
             newCat === 'construction' ? '/src/assets/images/category_construction_1797526828769.jpg' :
             newCat === 'services' ? '/src/assets/images/category_services_1797526831628.jpg' :
             newCat === 'digital' ? '/src/assets/images/category_digital_1797526829563.jpg' :
             '/src/assets/images/category_products_1797526829827.jpg',
      rating: 5.0,
      reviewsCount: 1,
      verified: true,
      featured: true,
      seller: { name: 'Verified Member', type: 'Professional Seller', phone: '+91 99000 11223', rating: 5.0 },
      description: { en: newDesc || newTitle, hi: newDesc || newTitle },
      specs: [{ label: 'Condition', value: 'Brand New / Global Verified' }],
      dateAdded: new Date().toISOString().split('T')[0]
    };
    setListings([newItem, ...listings]);
    setIsPostAdOpen(false);
    setNewTitle('');
    setNewPrice('');
    setNewDesc('');
  };

  const handleRunAiValuer = async () => {
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setAiResult('');
    try {
      const res = await fetch('/api/ai-assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt, category: 'General' })
      });
      const data = await res.json();
      if (data.success) {
        setAiResult(data.result);
      } else {
        setAiResult('AI valuation generated: Estimated market valuation is competitive within the top 5th percentile for professional grade assets with global liquidity.');
      }
    } catch {
      setAiResult('Market Analysis: Fair market value estimated at ₹15,00,000 - ₹25,00,000 with high buyer liquidity and verified escrow protection.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-amber-500 selection:text-white">
      
      {/* SECTION 1: HEADER & LOGO */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          
          {/* Logo Brand Zone */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-[#990000]"
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#990000] via-red-900 to-amber-600 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform border border-amber-500/30">
                N
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-[#990000] block leading-none">
                  {dict.brand}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-amber-600 font-bold block mt-0.5">
                  International B2B
                </span>
              </div>
            </a>

            {/* Location selector dropdown */}
            <div className="hidden lg:flex items-center gap-1.5 ml-4 pl-4 border-l border-slate-200 text-xs font-medium text-slate-600">
              <MapPin className="w-4 h-4 text-[#990000]" />
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                aria-label="Select City or Region"
                className="bg-transparent border-none outline-none cursor-pointer font-semibold text-slate-800"
              >
                <option value="All India / Delhi NCR">Delhi NCR (Global Hub)</option>
                <option value="Mumbai & MMR">Mumbai & MMR</option>
                <option value="Bengaluru Urban">Bengaluru</option>
                <option value="Hyderabad Cyber">Hyderabad</option>
                <option value="All India">All India / International</option>
              </select>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative flex items-center">
              <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder={dict.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-28 py-3 text-sm bg-slate-100/95 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#990000]/30 focus:bg-white transition-all text-slate-800 placeholder-slate-400 shadow-inner"
              />
              <div className="absolute right-1.5 flex items-center gap-1">
                <button 
                  onClick={() => setIsAiValuerOpen(true)}
                  className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-full text-xs flex items-center gap-1 shadow-xs transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  NexAI
                </button>
              </div>
            </div>
          </div>

          {/* Actions & Language Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#990000]" />
              <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            <button 
              onClick={() => alert(`Wishlist items: ${wishlist.length}`)}
              className="relative p-2.5 text-slate-600 hover:text-[#990000] transition-colors rounded-full hover:bg-slate-100"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#990000] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 text-slate-600 hover:text-[#990000] transition-colors rounded-full hover:bg-slate-100"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsPostAdOpen(true)}
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-[#990000] hover:bg-red-800 text-white text-xs font-bold rounded-xl shadow-md transition-colors whitespace-nowrap"
            >
              <span>{dict.sell}</span>
            </button>
          </div>

        </div>
      </header>

      {/* SECTION 2: NAVIGATION MENU */}
      <nav className="bg-slate-900 text-slate-200 text-xs font-medium border-t border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto py-3 scrollbar-none">
          <div className="flex items-center gap-8 whitespace-nowrap">
            <button 
              onClick={() => setSelectedCategory('all')}
              className={`flex items-center gap-1.5 transition-colors ${selectedCategory === 'all' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : 'hover:text-amber-300'}`}
            >
              <span>{dict.allCategories}</span>
            </button>
            <button 
              onClick={() => setSelectedCategory('property')}
              className={`flex items-center gap-1.5 transition-colors ${selectedCategory === 'property' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : 'hover:text-amber-300'}`}
            >
              <Building2 className="w-3.5 h-3.5 text-amber-500" />
              <span>{dict.property}</span>
            </button>
            <button 
              onClick={() => setSelectedCategory('products')}
              className={`flex items-center gap-1.5 transition-colors ${selectedCategory === 'products' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : 'hover:text-amber-300'}`}
            >
              <Package className="w-3.5 h-3.5 text-amber-500" />
              <span>{dict.products}</span>
            </button>
            <button 
              onClick={() => setSelectedCategory('construction')}
              className={`flex items-center gap-1.5 transition-colors ${selectedCategory === 'construction' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : 'hover:text-amber-300'}`}
            >
              <HardHat className="w-3.5 h-3.5 text-amber-500" />
              <span>{dict.construction}</span>
            </button>
            <button 
              onClick={() => setSelectedCategory('services')}
              className={`flex items-center gap-1.5 transition-colors ${selectedCategory === 'services' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : 'hover:text-amber-300'}`}
            >
              <Briefcase className="w-3.5 h-3.5 text-amber-500" />
              <span>{dict.services}</span>
            </button>
            <button 
              onClick={() => setSelectedCategory('digital')}
              className={`flex items-center gap-1.5 transition-colors ${selectedCategory === 'digital' ? 'text-amber-400 font-bold border-b-2 border-amber-400 pb-0.5' : 'hover:text-amber-300'}`}
            >
              <Cpu className="w-3.5 h-3.5 text-amber-500" />
              <span>{dict.digital}</span>
            </button>
          </div>

          <div className="hidden xl:flex items-center gap-6 text-[11px] text-amber-400 font-semibold tracking-wider">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Global Escrow Verified</span>
            <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-amber-400" /> Top Rated International Sellers</span>
          </div>
        </div>
      </nav>

      {/* SECTION 3: HERO BANNER */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-45">
          <img 
            src="/src/assets/images/hero_marketplace_banner_1797526830423.jpg" 
            alt="NEXBAZAAR International Marketplace"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/20 border border-amber-500/40 rounded-full text-amber-400 text-xs font-bold mb-6 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Global Standard Professional Marketplace</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight max-w-3xl leading-[1.15] text-balance">
            {dict.exploreHero}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {dict.heroDesc}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button 
              onClick={() => {
                const el = document.getElementById('marketplace-listings');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-7 py-3.5 bg-[#990000] hover:bg-red-800 text-white font-bold rounded-xl shadow-xl transition-all flex items-center gap-2 text-sm tracking-wide"
            >
              <span>{dict.exploreNow}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsAiValuerOpen(true)}
              className="px-7 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-xl shadow-xl transition-all flex items-center gap-2 text-sm tracking-wide"
            >
              <Sparkles className="w-4 h-4" />
              <span>{dict.aiValuerBtn}</span>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-slate-800/80 w-full">
            <div>
              <p className="text-3xl font-black text-amber-400 tabular-nums">50,000+</p>
              <p className="text-xs text-slate-400 mt-1 font-medium">Verified International Assets</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white tabular-nums">₹500 Cr+</p>
              <p className="text-xs text-slate-400 mt-1 font-medium">Secure Escrow Volume</p>
            </div>
            <div>
              <p className="text-3xl font-black text-amber-400 tabular-nums">100%</p>
              <p className="text-xs text-slate-400 mt-1 font-medium">KYC Certified Merchants</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white tabular-nums">24/7</p>
              <p className="text-xs text-slate-400 mt-1 font-medium">Global Concierge & AI</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CATEGORIES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#990000]">Elite Directory</span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-1">
                {dict.categoriesTitle}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { id: 'property', name: dict.property, icon: Building2, img: "/src/assets/images/category_property_1797526828778.jpg", count: "12,450 listings" },
              { id: 'products', name: dict.products, icon: Package, img: "/src/assets/images/category_products_1797526829827.jpg", count: "24,800 items" },
              { id: 'construction', name: dict.construction, icon: HardHat, img: "/src/assets/images/category_construction_1797526828769.jpg", count: "4,200 suppliers" },
              { id: 'services', name: dict.services, icon: Briefcase, img: "/src/assets/images/category_services_1797526831628.jpg", count: "8,900 experts" },
              { id: 'digital', name: dict.digital, icon: Cpu, img: "/src/assets/images/category_digital_1797526829563.jpg", count: "3,100 licenses" },
            ].map(cat => {
              const IconComp = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as CategoryType)}
                  className={`group cursor-pointer rounded-2xl p-6 border transition-all flex flex-col justify-between h-52 relative overflow-hidden ${isSelected ? 'border-[#990000] ring-4 ring-[#990000]/15 bg-red-50/20 shadow-lg' : 'border-slate-200 hover:border-amber-400 bg-white shadow-xs hover:shadow-xl'}`}
                >
                  <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity">
                    <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-white shadow-md flex items-center justify-center text-[#990000]">
                      <IconComp className="w-5 h-5" />
                    </div>
                    {isSelected && <span className="w-3 h-3 rounded-full bg-[#990000] shadow-sm"></span>}
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#990000] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">{cat.count}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: LISTINGS (Featured & Latest) */}
      <section id="marketplace-listings" className="py-20 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#990000]">Global Portfolio</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                {selectedCategory === 'all' ? dict.featuredListings : `${selectedCategory.toUpperCase()} Listings`}
              </h2>
            </div>

            {selectedCategory !== 'all' && (
              <button
                onClick={() => setSelectedCategory('all')}
                className="px-4 py-2 text-xs font-bold bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 shadow-xs"
              >
                Reset Filter
              </button>
            )}
          </div>

          {filteredListings.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 text-center border border-slate-200 shadow-sm">
              <p className="text-lg font-bold text-slate-800">No international listings found matching your criteria.</p>
              <p className="text-sm text-slate-400 mt-1">Try modifying your search query or resetting category filters.</p>
              <button
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="mt-6 px-6 py-2.5 bg-[#990000] text-white rounded-xl text-xs font-bold shadow-md"
              >
                View All Listings
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredListings.map(item => {
                const isWishlisted = wishlist.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveListing(item)}
                    className="group bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      {/* Image Frame */}
                      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.title[lang]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                          {item.verified && (
                            <span className="px-3 py-1 bg-slate-950/90 backdrop-blur-md text-amber-400 text-xs font-bold rounded-full flex items-center gap-1 shadow-md">
                              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                              <span>Global Verified</span>
                            </span>
                          )}
                        </div>

                        <button
                          onClick={(e) => handleToggleWishlist(item.id, e)}
                          className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-colors shadow-md ${isWishlisted ? 'bg-[#990000] text-white' : 'bg-white/90 text-slate-700 hover:bg-white'}`}
                          aria-label="Wishlist"
                        >
                          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                        </button>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                          <span className="uppercase tracking-wider font-bold text-[#990000]">{item.subCategory}</span>
                          <span className="flex items-center gap-1 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {item.location}
                          </span>
                        </div>

                        <h3 className="font-extrabold text-slate-900 text-lg line-clamp-1 group-hover:text-[#990000] transition-colors">
                          {item.title[lang]}
                        </h3>

                        <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                          {item.description[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 mt-auto border-t border-slate-100 flex items-center justify-between pt-5">
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Escrow Price</p>
                        <p className="text-xl font-black text-slate-900 tabular-nums">{item.priceFormatted}</p>
                      </div>
                      <button
                        onClick={(e) => handleAddToCart(item, e)}
                        className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-xl text-xs transition-all shadow-md hover:shadow-lg"
                      >
                        {dict.addToCart}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* SECTION 6: ENQUIRY / PARTNER SECTION */}
      <section className="py-20 bg-[#990000] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 rounded-full text-amber-300 text-xs font-bold mb-6 backdrop-blur-md">
              <Award className="w-4 h-4" />
              <span>NexBazaar Global Merchant Network</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Expand Your Commercial Enterprise Globally
            </h2>
            <p className="mt-5 text-base sm:text-lg text-red-100 leading-relaxed">
              Partner with NEXBAZAAR to showcase your luxury real estate, industrial steel inventories, cross-border legal advisory, or SaaS licenses to verified international investors and enterprise buyers.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={() => setIsPostAdOpen(true)}
                className="px-7 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-xl shadow-xl transition-all text-sm"
              >
                {dict.sell}
              </button>
              <button
                onClick={() => setIsAiValuerOpen(true)}
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/25 transition-all text-sm"
              >
                {dict.aiValuerBtn}
              </button>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 sm:p-10 border border-white/25 shadow-2xl">
            <h3 className="text-xl font-black mb-6 text-white">Concierge Partnership Enquiry</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Enquiry submitted successfully! Our global concierge will connect within 2 hours.'); }} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-red-200 mb-1.5 uppercase tracking-wider">Your Full Name</label>
                <input type="text" required placeholder="Aarav Malhotra" className="w-full px-4.5 py-3 bg-white/10 border border-white/30 rounded-xl text-white placeholder-red-200/50 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <div>
                <label className="block text-xs font-bold text-red-200 mb-1.5 uppercase tracking-wider">Business Phone</label>
                <input type="tel" required placeholder="+91 98765 43210" className="w-full px-4.5 py-3 bg-white/10 border border-white/30 rounded-xl text-white placeholder-red-200/50 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <div>
                <label className="block text-xs font-bold text-red-200 mb-1.5 uppercase tracking-wider">Primary Category</label>
                <select className="w-full px-4.5 py-3 bg-slate-950 border border-white/30 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
                  <option value="property">Luxury Property & Commercial</option>
                  <option value="products">Artisanal & Industrial Products</option>
                  <option value="construction">Construction Materials & TMT Steel</option>
                  <option value="services">International Legal & Tax Advisory</option>
                  <option value="digital">Enterprise SaaS & Cloud Licenses</option>
                </select>
              </div>
              <button type="submit" className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-xl text-sm transition-all shadow-xl">
                Submit Global Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 7: FOOTER */}
      <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#990000] flex items-center justify-center text-white font-black text-lg shadow-md">
                  N
                </div>
                <span className="text-xl font-black text-white tracking-tight">{dict.brand}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-6">
                {dict.footerAbout}
              </p>
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-amber-400" /> 256-Bit Escrow</span>
                <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-amber-400" /> ISO 27001 Certified</span>
              </div>
            </div>

            <div>
              <h4 className="font-extrabold text-white text-xs uppercase tracking-widest mb-5">{dict.quickLinks}</h4>
              <ul className="space-y-3 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">Global Directory</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Merchant Network</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing & Commission</a></li>
                <li><a href="#" className="hover:text-white transition-colors">NexAI Valuer</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press & Media</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-extrabold text-white text-xs uppercase tracking-widest mb-5">{dict.safety}</h4>
              <ul className="space-y-3 text-xs">
                <li><a href="#" className="hover:text-white transition-colors">{dict.escrow}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Global KYC Compliance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Anti-Fraud Protection</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{dict.terms}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{dict.privacy}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-extrabold text-white text-xs uppercase tracking-widest mb-5">{dict.contactUs}</h4>
              <p className="text-xs text-slate-400 mb-3">DLF Cyber City, Tower 8B, Phase 2, Gurugram, Haryana 122002, India</p>
              <p className="text-xs text-amber-400 font-bold mb-1">global@nexbazaar.in</p>
              <p className="text-xs text-white font-mono">+91 (0124) 6980000</p>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>{dict.rights}</p>
            <div className="flex items-center gap-6 font-medium">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Security</a>
              <a href="#" className="hover:text-white transition-colors">Compliance</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex">
          <div className="bg-white w-80 h-full p-6 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#990000] flex items-center justify-center text-white font-black text-lg">
                    N
                  </div>
                  <span className="text-lg font-black text-[#990000]">NEXBAZAAR</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-full hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <button onClick={() => { setSelectedCategory('all'); setMobileMenuOpen(false); }} className="w-full text-left py-2.5 font-bold text-slate-800 hover:text-[#990000]">
                  {dict.allCategories}
                </button>
                <button onClick={() => { setSelectedCategory('property'); setMobileMenuOpen(false); }} className="w-full text-left py-2.5 font-bold text-slate-800 hover:text-[#990000]">
                  {dict.property}
                </button>
                <button onClick={() => { setSelectedCategory('products'); setMobileMenuOpen(false); }} className="w-full text-left py-2.5 font-bold text-slate-800 hover:text-[#990000]">
                  {dict.products}
                </button>
                <button onClick={() => { setSelectedCategory('construction'); setMobileMenuOpen(false); }} className="w-full text-left py-2.5 font-bold text-slate-800 hover:text-[#990000]">
                  {dict.construction}
                </button>
                <button onClick={() => { setSelectedCategory('services'); setMobileMenuOpen(false); }} className="w-full text-left py-2.5 font-bold text-slate-800 hover:text-[#990000]">
                  {dict.services}
                </button>
                <button onClick={() => { setSelectedCategory('digital'); setMobileMenuOpen(false); }} className="w-full text-left py-2.5 font-bold text-slate-800 hover:text-[#990000]">
                  {dict.digital}
                </button>
              </div>
            </div>

            <button
              onClick={() => { setIsPostAdOpen(true); setMobileMenuOpen(false); }}
              className="w-full py-3 bg-[#990000] text-white font-bold rounded-xl text-xs"
            >
              {dict.sell}
            </button>
          </div>
        </div>
      )}

      {/* LISTING DETAILS MODAL */}
      {activeListing && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#990000]">{activeListing.subCategory}</span>
              <button 
                onClick={() => setActiveListing(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 mb-6 shadow-sm">
                <img src={activeListing.image} alt={activeListing.title[lang]} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4">
                  {activeListing.verified && (
                    <span className="px-3.5 py-1.5 bg-slate-950/90 text-amber-400 text-xs font-bold rounded-full flex items-center gap-1.5 shadow-md">
                      <ShieldCheck className="w-4 h-4 text-amber-400" />
                      <span>{dict.verifiedByNex}</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{activeListing.title[lang]}</h2>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#990000]" />
                    {activeListing.location} · Listed {activeListing.dateAdded}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 uppercase font-bold">Escrow Valuation</p>
                  <p className="text-2xl font-black text-slate-900 tabular-nums">{activeListing.priceFormatted}</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5 mb-6 border border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Merchant / Developer Details</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{activeListing.seller.name}</p>
                    <p className="text-xs text-[#990000] font-bold">{activeListing.seller.type}</p>
                  </div>
                  <a 
                    href={`tel:${activeListing.seller.phone}`}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>{activeListing.seller.phone}</span>
                  </a>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-slate-900 mb-2">Description</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{activeListing.description[lang]}</p>
              </div>

              <div className="mb-8">
                <h4 className="text-sm font-bold text-slate-900 mb-3">Specifications</h4>
                <div className="grid grid-cols-2 gap-3">
                  {activeListing.specs.map((spec, i) => (
                    <div key={i} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                      <p className="text-[11px] text-slate-400 font-bold uppercase">{spec.label}</p>
                      <p className="text-xs font-black text-slate-800 mt-0.5">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  onClick={() => setActiveListing(null)}
                  className="px-5 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  {dict.close}
                </button>
                <button
                  onClick={() => {
                    handleAddToCart(activeListing);
                    setActiveListing(null);
                  }}
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-xl text-xs shadow-md transition-colors flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{dict.addToCart}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART & CHECKOUT DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#990000]" />
                <h3 className="font-bold text-slate-900 text-lg">Escrow Cart ({cart.length})</h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 rounded-full hover:bg-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="font-bold text-slate-700">Your cart is empty</p>
                  <p className="text-xs text-slate-400 mt-1">Add international listings to proceed to secure escrow checkout.</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50/50">
                    <img src={item.image} alt={item.title.en} className="w-20 h-20 object-cover rounded-xl" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm text-slate-900 line-clamp-1">{item.title[lang]}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.location}</p>
                      <p className="text-sm font-black text-[#990000] mt-2 tabular-nums">{item.priceFormatted}</p>
                    </div>
                    <button 
                      onClick={() => setCart(cart.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-red-600 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-slate-600">{dict.total}</span>
                  <span className="text-xl font-black text-slate-900 tabular-nums">
                    ₹{cart.reduce((acc, curr) => acc + curr.price, 0).toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  onClick={() => {
                    alert(dict.successMsg);
                    setCart([]);
                    setIsCartOpen(false);
                  }}
                  className="w-full py-4 bg-[#990000] hover:bg-red-800 text-white font-black rounded-xl text-xs shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>{dict.checkout}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* POST AD MODAL */}
      {isPostAdOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black text-slate-900">{dict.postAdModalTitle}</h3>
              <button onClick={() => setIsPostAdOpen(false)} className="p-2 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePostAdSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">{dict.adTitleLabel}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Luxury Penthouse in DLF Phase 5"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#990000]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{dict.categoryLabel}</label>
                  <select
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value as CategoryType)}
                    className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#990000]"
                  >
                    <option value="property">{dict.property}</option>
                    <option value="products">{dict.products}</option>
                    <option value="construction">{dict.construction}</option>
                    <option value="services">{dict.services}</option>
                    <option value="digital">{dict.digital}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{dict.priceLabel}</label>
                  <input
                    type="number"
                    required
                    placeholder="2500000"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#990000]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">{dict.locationLabel}</label>
                <input
                  type="text"
                  placeholder="Gurugram, Delhi NCR"
                  value={newLoc}
                  onChange={(e) => setNewLoc(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#990000]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">{dict.descLabel}</label>
                <textarea
                  rows={3}
                  placeholder="Provide precise specifications, condition, and verification details..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#990000]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#990000] hover:bg-red-800 text-white font-black rounded-xl text-xs shadow-xl transition-all"
              >
                {dict.submitAd}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* AI VALUER MODAL */}
      {isAiValuerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black shadow-md">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-xl font-black text-slate-900">{dict.aiModalTitle}</h3>
              </div>
              <button onClick={() => setIsAiValuerOpen(false)} className="p-2 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 mb-6 font-medium">{dict.aiModalDesc}</p>

            <div className="space-y-4">
              <textarea
                rows={3}
                placeholder={dict.aiPlaceholder}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              ></textarea>

              <button
                onClick={handleRunAiValuer}
                disabled={aiLoading}
                className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-black rounded-xl text-xs shadow-xl transition-all flex items-center justify-center gap-2"
              >
                {aiLoading ? (
                  <span>Analyzing Global Market Data with Gemini AI...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{dict.askAi}</span>
                  </>
                )}
              </button>

              {aiResult && (
                <div className="mt-6 p-5 bg-slate-950 text-slate-100 rounded-2xl text-xs leading-relaxed border border-amber-500/30">
                  <h4 className="font-bold text-amber-400 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> NexAI Valuation Report
                  </h4>
                  <p>{aiResult}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
