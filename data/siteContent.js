// ALL EDITABLE CONTENT LIVES HERE. Prices are in PKR (plain numbers) — edit freely.
// To use your own photos: put files in /public/images/ and replace URLs with e.g. "/images/bridal-1.jpg"
const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const C = {
  brand: { name:"Artistic Aesthetics", tagline:"Timeless Bridal Glam, Intricate Henna & Cinematic SFX Artistry.",
    whatsapp:"923305891021", email:"artistic.aesthetics01@gmail.com", city:"Islamabad - Bannu, Pakistan", hours:"Mon–Sat, 10:00 am – 8:00 pm" }, // EDIT contact details
  nav: [["Services","services"],["Inspiration","inspiration"],["Quote Builder","quote"],["Academy","academy"],["About & Kit","kit"],["FAQ","faq"]],
  hero: {
    a: U("photo-1487412947147-5cebf100ffc2"), // REPLACE WITH YOUR OWN IMAGE: e.g., "/images/hero-bridal.jpg"
    b: "images/eye.jpg", // REPLACE WITH YOUR OWN IMAGE: e.g., "/images/hero-henna.jpg"
  },
  guestPrice: 8000, // PKR per extra party guest
  services: [
    { id:"bridal", icon:"sparkles", title:"Bridal Makeup", badge:"Most Popular", price:15000, duration:"4–5 hours", points:["Signature Barat / Walima glam","Luxury lashes, jewelry & dupatta setting","Optional trial session"], quoteName:"Signature Bridal" },
    { id:"party", icon:"brush", title:"Party & Editorial Glam", price:5000, duration:"1.5–2 hours", points:["Soft glam, dewy or matte finish","Hair styling add-on","Group discounts for family & bridesmaids"], quoteName:"Party Glam" },
    { id:"henna", icon:"flower", title:"Henna (Mehndi) Art", price:500, duration:"2–4 hours", points:["100% organic handmade cones","Intricate bridal full-arm designs","Minimalist & contemporary festive patterns"], quoteName:"Bridal Henna" },
    { id:"sfx", icon:"film", title:"SFX Makeup & Prosthetics", price:8000, duration:"Per shoot day", points:["Film, theatre & editorial FX","Realistic wounds, aging & transformations","On-set touch-ups"], quoteName:"SFX Day Rate" },
  ],
  addons: [
    { id:"trial", name:"Bridal Trial Session", price:12000 },
    { id:"travel", name:"Home Service / Venue Travel", price:8000 },
    { id:"lashes", name:"Luxury Mink Lashes & Extensions", price:2000 },
    { id:"henna", name:"Bridal Henna Add-on", price:3000 },
  ],
  inspiration: [
    { id:1, cat:"Bridal", title:"Crimson Barat Glam", img:"images/barat.jpeg", products:"Kashees, Matte Emilie, MAC, Glamourous Face, Sweet Touch, Miss Rose, Huda Beauty lashes", reel:true }, // REPLACE WITH YOUR OWN IMAGE
    { id:2, cat:"Bridal", title:"Walima Soft Rose", img:"images/walima.jpeg", products:"Kashees, Matte Emilie, MAC, Glamourous Face, Sweet Touch, Miss Rose, Huda Beauty lashes" }, // REPLACE WITH YOUR OWN IMAGE
    { id:3, cat:"Bridal", title:"Golden Hour Nikkah", img:"images/nikkah.jpeg", products:"Kashees, Matte Emilie, MAC, Glamourous Face, Sweet Touch, Miss Rose, Huda Beauty lashes" }, // REPLACE WITH YOUR OWN IMAGE
    { id:4, cat:"Bridal", title:"Classic Heirloom Bride", img:"images/mehndi4.jpeg", products:"Kashees, Matte Emilie, MAC, Glamourous Face, Sweet Touch, Miss Rose, Huda Beauty lashes" }, // REPLACE WITH YOUR OWN IMAGE
    { id:5, cat:"Party", title:"Satin Evening Glam", img:"images/glam.jpeg", products:"Kashees, Matte Emilie, MAC, Glamourous Face, Sweet Touch, Miss Rose, Huda Beauty lashes", reel:true }, // REPLACE WITH YOUR OWN IMAGE
    { id:6, cat:"Party", title:"Mehndi Night", img:"images/mehndibride.jpeg", products:"Kashees, Matte Emilie, MAC, Glamourous Face, Sweet Touch, Miss Rose, Huda Beauty lashes" }, // REPLACE WITH YOUR OWN IMAGE
    { id:7, cat:"Henna", title:"Full-Arm Bridal Mehndi", img:"images/full_arm.jpeg", products:"Organic henna paste, essential-oil sealant" }, // REPLACE WITH YOUR OWN IMAGE
    { id:8, cat:"Henna", title:"Contemporary Minimal Henna", img:"images/mehndi1.jpeg", products:"Organic henna paste, lemon-sugar sealant" }, // REPLACE WITH YOUR OWN IMAGE
    { id:9, cat:"SFX", title:"Cinematic Battle Wound", img:"/images/sfx2.jpeg", products:"Kryolan Derma Wax, Ben Nye Fake Blood" }, // REPLACE WITH YOUR OWN IMAGE
    { id:10, cat:"SFX", title:"Aged Character Transformation", img:"images/sfx1.jpeg", products:"Kryolan Latex, Ben Nye Creme Colors" }, // REPLACE WITH YOUR OWN IMAGE
  ],
  
  beforeAfter: {
    before: U("photo-1494790108377-be9c29b29330"), // REPLACE WITH YOUR OWN IMAGE: e.g., "/images/before.jpg"
    after: U("photo-1487412947147-5cebf100ffc2"), // REPLACE WITH YOUR OWN IMAGE: e.g., "/images/after.jpg"
  },
  academy: [
    { id:1, type:"Free Tip", title:"Flawless Base in 12 Minutes", dur:"12 min", price:0, img:U("photo-1596462502278-27bfdc403348"), syllabus:["Skin prep essentials","Foundation matching","Setting without cakiness"] }, // REPLACE WITH YOUR OWN IMAGE
    { id:2, type:"Free Tip", title:"Henna Aftercare for Deep Stains", dur:"8 min", price:0, img:U("photo-1583001931096-959e9a1a6223"), syllabus:["Lemon-sugar sealing","What to avoid for 24h","Removing paste cleanly"] }, // REPLACE WITH YOUR OWN IMAGE
    { id:3, type:"Masterclass", title:"Bridal Makeup Masterclass", dur:"4-Week Course", price:25000, img:U("photo-1522337360788-8b13dee7a37e"), syllabus:["Face mapping & skin types","Barat, Walima & Nikkah looks","Lash application & jewelry setting","Building your bridal kit"] }, // REPLACE WITH YOUR OWN IMAGE
    { id:4, type:"Masterclass", title:"Intro to SFX & Prosthetics", dur:"3-Week Course", price:30000, img:U("photo-1509248961158-e54f6934749c"), syllabus:["Wounds & bruising","Latex & silicone basics","Aging techniques","On-set workflow"] }, // REPLACE WITH YOUR OWN IMAGE
  ],
  kitBrands:["Kashees", "Matte Emilie", "MAC", "Glamourous Face", "Sweet Touch", "Miss Rose", "Huda Beauty" ,"NARS","Kryolan (SFX)","Ben Nye"],
  hygiene:[
    { icon:"shield", t:"Hospital-Grade Brush Sanitization", d:"Every brush is disinfected between clients with medical-grade solution." },
    { icon:"drop", t:"Disposable Mascara & Lip Wands", d:"Single-use applicators for every client — no double dipping, ever." },
    { icon:"leaf", t:"100% Organic Chemical-Free Henna", d:"Hand-rolled cones from pure henna, essential oils and lemon. No black dyes." },
  ],
  testimonials:[
    { name:"Ayesha K.", service:"Bridal Makeup", text:"My makeup stayed flawless from the nikkah to the last photo at 2 am. She understood my skin tone and outfit perfectly, and the trial removed every worry." },
    { name:"Hira M.", service:"Bridal Henna", text:"The detailing on my mehndi was unreal — guests thought it was lace. The stain came out dark and lasted nearly two weeks." },
    { name:"Danish R., Director", service:"SFX / Film", text:"Prosthetics were on set on time and held through 12-hour shoot days. Professional, discreet and genuinely cinematic work." },
  ],
  faqs:[
    { q:"What is your advance deposit policy?", a:"A 30% advance locks your date and is adjusted against the final bill. It is non-refundable but transferable once with 14 days' notice." },
    { q:"Do you charge for home service travel?", a:"Home service is available across the city; travel is quoted by distance and is included in the Quote Builder add-on. Out-of-city travel is quoted separately." },
    { q:"When should I schedule my bridal trial?", a:"Book your trial 3–4 weeks before the event so we can refine the look and adjust if needed. Trials take about two hours." },
    { q:"How do I get the darkest henna stain?", a:"Leave the paste on for 6–8 hours, seal with lemon-sugar, avoid water for 24 hours and apply a little natural oil afterwards." },
    { q:"How far ahead should we book SFX?", a:"Please send your brief 3–4 weeks ahead for design and prosthetic prep. Larger productions may need 6+ weeks." },
  ],
  quizVibes:{
    "Soft Dewy":"Radiant skin, peachy-rose cheeks and a glossy soft lip — effortless and photogenic.",
    "Bold Glam":"Sculpted contour, statement lashes and a rich, defined lip for a high-impact entrance.",
    "Traditional":"Classic red lip, defined winged eyes and gold-toned shimmer, perfect with heirloom jewelry.",
    "Editorial":"Fashion-forward color, graphic liner and skin-first finish — made for the camera.",
  },
};
export default C;
