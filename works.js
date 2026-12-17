/* All artwork on the site. Edit titles and captions here.
   id = file name in /images (id.webp large, id-s.webp small), w/h = image size
   cat = football | vehicles | celebrations | brands
   featured: true puts the piece in the 3D slider. Delete a line to remove a piece. */
const WORKS = [
  {id:"champions", w:1452,h:1800, cat:"football", featured:true, title:"Champions", text:"A whole squad, one trophy and flat red. The team photo rebuilt as a title-winning poster."},
  {id:"match-mondulkiri", w:1430,h:1800, cat:"football", featured:true, title:"Match day: Banteay Meanchey vs Mondulkiri", text:"Three players lit in stadium blue, with custom metallic Khmer lettering."},
  {id:"independence-sky", w:1507,h:1800, cat:"celebrations", featured:true, title:"Independence Day, 9 November", text:"The Independence Monument under open sky, wrapped in the national colours."},
  {id:"cola", w:1800,h:1800, cat:"brands", featured:true, title:"Cambodia Cola", text:"One can, one red and a line of Khmer type that leans as hard as the product."},
  {id:"match-purple", w:1440,h:1800, cat:"football", featured:true, title:"Match day in purple", text:"A single portrait against the kit colour, with the headline pressed into the background."},
  {id:"independence-rose", w:1507,h:1800, cat:"celebrations", featured:true, title:"73rd Independence Day", text:"Rose-gold monument, Khmer ornament and fireworks for K Prestige Aesthetics."},
  {id:"match-ponlok", w:1170,h:1464, cat:"football", featured:true, title:"Match day: Ponlok Khmer Sport Family", text:"A quiet, film-poster take on a match announcement."},
  {id:"coronation", w:1800,h:1800, cat:"celebrations", featured:true, title:"Coronation anniversary, 29 October", text:"A formal greeting in white and gold for the 22nd anniversary."},
  {id:"independence-paper", w:1507,h:1800, cat:"celebrations", featured:true, title:"Independence Day in one colour", text:"The monument and skyline drawn entirely in shades of red."},

  {id:"match-preyveng", w:1430,h:1800, cat:"football", title:"Next match: Banteay Meanchey vs Prey Veng"},
  {id:"final-score", w:1430,h:1800, cat:"football", title:"Final result: Poipet 3–2 Preah Netr Preah"},
  {id:"u16-score", w:1042,h:1288, cat:"football", title:"U16 full-time score card"},
  {id:"fulltime-11", w:1470,h:1786, cat:"football", title:"Full-time score card, 1–1"},
  {id:"schedule", w:1080,h:1350, cat:"football", title:"Youth team match schedule"},

  {id:"byd", w:1080,h:1080, cat:"vehicles", title:"BYD, 0% offer"},
  {id:"car-offer", w:1080,h:1080, cat:"vehicles", title:"Car offer, up to 10% off"},
  {id:"mg-pchum-ben", w:1800,h:789, cat:"vehicles", title:"MG Pchum Ben promotion banner"},
  {id:"suzuki", w:1080,h:1080, cat:"vehicles", title:"Suzuki, 3 big promotions"},
  {id:"hfc-moto", w:736,h:736, cat:"vehicles", title:"HFC motorbike loan, 3 hours"},
  {id:"three-motos", w:736,h:736, cat:"vehicles", title:"Which motorbike do you love?"},
  {id:"jetour", w:736,h:736, cat:"vehicles", title:"Jetour roadshow and test drive"},
  {id:"isuzu", w:736,h:736, cat:"vehicles", title:"Isuzu, which one suits you?"},

  {id:"independence-red", w:736,h:736, cat:"celebrations", title:"Independence Day, red silk"},
  {id:"royal-portrait", w:736,h:920, cat:"celebrations", title:"Royal birthday tribute"},
  {id:"chinese-new-year", w:735,h:790, cat:"celebrations", title:"Happy Chinese New Year"},
  {id:"water-festival", w:1200,h:1200, cat:"celebrations", title:"Water Festival greeting"},
  {id:"khmer-new-year", w:1200,h:903, cat:"celebrations", title:"Khmer New Year, Lucky Burger"},

  {id:"studio-cover", w:1800,h:666, cat:"brands", title:"Post Design Studio page cover"},
  {id:"iced-latte", w:736,h:940, cat:"brands", title:"Code Coffee iced latte"},
  {id:"nadi", w:736,h:920, cat:"brands", title:"Nadi shophouses"},
  {id:"aspor", w:1280,h:1058, cat:"brands", title:"Aspor company banner"},
  {id:"studio-logo", w:1800,h:1200, cat:"brands", title:"Post Design Studio logo"},
  {id:"school", w:1800,h:667, cat:"brands", title:"School admission banner"}
];
const CATS = {football:"Football", vehicles:"Cars and motorbikes", celebrations:"Holidays and festivals", brands:"Brands and business"};
/* The orbiting ring: the apps you design with.
   Two-letter icons are name, letters, background, colour. The others are name + drawing. */
const APPS = [
  ["Photoshop", "Ps", "#001e36", "#31a8ff"],
  ["Illustrator", "Ai", "#330000", "#ff9a00"],
  ["After Effects", "Ae", "#1a0a4a", "#b3a1ff"],
  ["Premiere Pro", "Pr", "#2a0052", "#ea9bff"],
  ["Figma", `<rect width="92" height="92" rx="21" fill="#fff"/><g transform="translate(27 17.5)"><path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></g>`],
  ["Canva", `<defs><linearGradient id="cv" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#00c4cc"/><stop offset="1" stop-color="#7d2ae8"/></linearGradient></defs><rect width="92" height="92" rx="21" fill="url(#cv)"/><path d="M60 35c2-9-4-14-12-12-12 3-20 17-19 30 1 11 8 17 17 15 7-1 13-6 17-13" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`],
  ["CapCut", `<rect width="92" height="92" rx="21" fill="#fff"/><path d="M58 36v-5a6 6 0 0 0-6-6H25a6 6 0 0 0-6 6v7l54 26M58 56v5a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6v-7l54-26" fill="none" stroke="#000" stroke-width="7.5" stroke-linejoin="round"/>`],
  ["Adobe XD", "Xd", "#470137", "#ff61f6"]
];
/* UI/UX project: YummyGo app screens */
const SCREENS = [
  {id:"yummygo-login", w:362,h:786, title:"Log in", text:"Phone, email or one-time code"},
  {id:"yummygo-home", w:362,h:786, title:"Home", text:"Cuisines, brands and daily offers"},
  {id:"yummygo-offers", w:362,h:786, title:"Mega offer", text:"Discounted dishes nearby"},
  {id:"yummygo-store", w:362,h:786, title:"Restaurant menu", text:"Pteas Num Banh Chok"},
  {id:"yummygo-drinks", w:362,h:786, title:"Drinks menu", text:"Store recommendations"},
  {id:"yummygo-product", w:362,h:786, title:"Product", text:"Details, customising and reviews"},
  {id:"yummygo-order", w:362,h:786, title:"Submit order", text:"Coupons, delivery and total"},
  {id:"yummygo-payment", w:362,h:786, title:"Payment", text:"Cash, PayPal or card"}
];
/* Certificates */
const CERTS = [
  {id:"cert-beyond-success", w:1159,h:817, title:"Beyond Success", text:"Participant certificate in the leadership and personal growth programme by Dr. John C. Maxwell."},
  {id:"cert-light-a-dream", w:1018,h:726, title:"Light A Dream Scholarship camp", text:"Certificate of participation, Project Battambang."},
  {id:"cert-lads-camp", w:921,h:647, title:"LADS camp", text:"Certificate of appreciation, Project Battambang, December 2024."},
  {id:"cert-villages", w:955,h:675, title:"Serving the villages of Poipet", text:"Certificate of appreciation, Project Battambang, December 2023."},
  {id:"cert-life-skills", w:941,h:665, title:"Life skills and self-awareness", text:"21-hour youth workshop, Bomnin Program, January 2021."}
];
/* Contact details used by the form */
const CONTACT = {whatsapp:"855888222035", email:"loemvuthy09@gmail.com"};
