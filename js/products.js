// Asaana event & celebration packages.
// To use real photos later, add an `image` property to a package object, e.g.
// image: "images/wedding-dispenser.jpg"
const PRODUCTS = [
  {
    id: 1,
    name: "Royal Wedding Dispenser Pack (3 x 25L)",
    category: "Weddings",
    price: 200,
    hue: 24,
    featured: true,
    image: "images/dispensers-25l.jpg",
    description: "75 litres total (~250 guests). Three 25L party-size dispensers brewed fresh and chilled for your reception."
  },
  {
    id: 2,
    name: "Wedding Reception Trio (3 x 5 Gallons)",
    category: "Weddings",
    price: 50,
    hue: 32,
    featured: true,
    image: "images/party-jugs-5gal.jpg",
    description: "Serves ~160–180 guests. Three 18.9L party jugs with rich caramelized corn flavour and ice-ready finish."
  },
  {
    id: 3,
    name: "Bridal Table Glass Bottle Crate (24 Bottles)",
    category: "Weddings",
    price: 10,
    hue: 16,
    featured: false,
    image: "images/bottle.jpg",
    description: "24 chilled glass bottles of Mrs Dora's Special Asana for high-table guests and bridal party gift bags."
  },
  {
    id: 4,
    name: "Birthday Party Gallon (5 Gallons)",
    category: "Birthdays",
    price: 300,
    hue: 28,
    featured: true,
    image: "images/yellow-gallon.jpg",
    description: "Serves ~60–75 guests. Handcrafted 5-gallon celebration batch infused with warm spices."
  },
  {
    id: 5,
    name: "Birthday Chilled Bottle Pack (12 Bottles)",
    category: "Birthdays",
    price: 150,
    hue: 40,
    featured: false,
    image: "images/bottle.jpg",
    description: "12 ready-to-serve chilled glass bottles—easy to hand out at birthday parties and house hangouts."
  },
  {
    id: 6,
    name: "Compact Birthday & Picnic Jerrycan (5L)",
    category: "Birthdays",
    price: 50,
    hue: 18,
    featured: false,
    image: "images/jerrycan-5l.jpg",
    description: "5 litres of naturally fermented, frothy homemade asaana—ideal for small family birthdays."
  },
  {
    id: 7,
    name: "Outdooring & Naming Ceremony Trio (3 x 25L)",
    category: "Naming Ceremonies",
    price: 150,
    hue: 22,
    featured: true,
    image: "images/dispensers-25l.jpg",
    description: "75 litres total for grand outdooring and naming ceremonies. Delivered chilled early morning."
  },
  {
    id: 8,
    name: "Naming Ceremony Family Batch (5 Gallons)",
    category: "Naming Ceremonies",
    price: 350,
    hue: 35,
    featured: false,
    image: "images/yellow-gallon.jpg",
    description: "Traditional 5-gallon jerrycan brewed with caramelized corn and natural spices for family gatherings."
  },
  {
    id: 9,
    name: "Elders & VIP Bottle Crate (18 Bottles)",
    category: "Naming Ceremonies",
    price: 245,
    hue: 14,
    featured: false,
    image: "images/bottle.jpg",
    description: "18 sealed glass bottles with cream labels for elders, pastors, and special guests."
  },
  {
    id: 10,
    name: "Full Ceremony Assorted Combo",
    category: "Events",
    price: 1650,
    hue: 26,
    featured: false,
    image: "images/full-range.jpg",
    description: "Mix of 25L dispensers, 5-gallon party jugs, and glass bottles for large funerals, church programs, and festivals."
  },
  {
    id: 11,
    name: "Corporate & Church Event Pack (3 x 5 Gallons)",
    category: "Events",
    price: 980,
    hue: 30,
    featured: false,
    image: "images/party-jugs-5gal.jpg",
    description: "Serves ~160–180 guests. Reliable bulk supply for conferences, engagements, and community events."
  },
  {
    id: 12,
    name: "Event Tasting & Sample Jerrycan (5L)",
    category: "Events",
    price: 135,
    hue: 20,
    featured: false,
    image: "images/jerrycan-5l.jpg",
    description: "5-litre tasting batch so you and your family can sample Mrs Dora's Special Asana before booking."
  }
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "₵" + n.toFixed(2);
}

// Builds the image area for a package card (real image or coloured placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to booking</button>
        </div>
      </div>
    </article>
  `;
}