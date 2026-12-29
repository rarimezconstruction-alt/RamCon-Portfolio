/* =========================================================
   DATA — edit your content here.
   - Add / remove / reorder projects in the PROJECTS list.
   - Put the photo inside the /images folder and write its file name.
   - category: "residential", "commercial" or "renovation"
     (use a space for more than one, e.g. "commercial renovation")
   ========================================================= */

/* SERVICES
   - filter: clicking the card shows the projects with this category.
     Leave it out (or "") and the card links to the Contact section instead. */
const SERVICES = [
  {
    name: "Residential",
    text: "New homes built with quality materials, skilled workmanship and attention to detail.",
    icon: "home",
    filter: "residential",
  },
  {
    name: "Commercial",
    text: "Offices, shops and institutional spaces delivered on time and to specification.",
    icon: "building",
    filter: "commercial",
  },
  {
    name: "Renovations",
    text: "Interior and exterior upgrades that refresh and add value to existing spaces.",
    icon: "hammer",
    filter: "renovation",
  },
  {
    name: "Architectural Designs",
    text: "Practical, well-planned designs that turn your ideas into buildable plans.",
    icon: "ruler",
  },
  {
    name: "Estimations",
    text: "Clear and accurate cost estimates so you can plan your project with confidence.",
    icon: "calc",
  },
  {
    name: "Infrastructure",
    text: "Dependable construction for roads, drainage and community infrastructure.",
    icon: "road",
  },
];

const PROJECTS = [
  {
    title: "Tierra Vista Clubhouse",
    location: "Tierra Vista Subdivision",
    type: "Renovation",
    category: "renovation",
    image: "images/tierra-vista-clubhouse.jpg",
  },
  {
    title: "Lazaro’s Residence",
    location: "Tierra Vista Subdivision",
    type: "Exterior and Interior Renovation",
    category: "renovation",
    image: "images/lazaro-residence.jpg",
  },
  {
    title: "Mayor’s Residence",
    location: "Summit Point Country Club",
    type: "Residential Construction",
    category: "residential",
    image: "images/mayors-residence.jpg",
  },
  {
    title: "Gainza’s Residence",
    location: "Tierra Vista Subdivision",
    type: "Residential Construction",
    category: "residential",
    image: "images/gainza-residence.jpg",
  },
  {
    title: "RAMCON’s Office",
    location: "GRR Building, Brgy. 10, Lipa City",
    type: "Commercial Construction",
    category: "commercial",
    image: "images/ramcon-office.jpg",
  },
  {
    title: "Parish Office",
    location: "Parish of St. Therese of the Child Jesus, Talisay, Lipa City",
    type: "Commercial Construction",
    category: "commercial",
    image: "images/parish-office.jpg",
  },
  {
    title: "Tolentino’s Residence",
    location: "San Carlos Homes, San Carlos, Lipa City",
    type: "Interior Renovation",
    category: "renovation",
    image: "images/tolentino-residence.jpg",
  },
  {
    title: "Caunca Residence",
    location: "Citadella Executive Village, Las Piñas",
    type: "Residential Renovation",
    category: "renovation",
    image: "images/caunca-residence.jpg",
  },
  {
    title: "Ramirez Residence",
    location: "Tierra Vista Subdivision, Lipa City",
    type: "Residential Construction",
    category: "residential",
    image: "images/ramirez-residence.jpg",
  },
  {
    title: "Magtibay Residence",
    location: "Barangay 9, Lipa City",
    type: "Ceiling and Painting Renovation",
    category: "renovation",
    image: "images/magtibay-residence.jpg",
  },
  {
    title: "Mission Garage",
    location: "Tierra Vista, Lipa City, Batangas",
    type: "Garage Renovation",
    category: "renovation",
    image: "images/mission-garage.jpg",
  },
  {
    title: "Wholesale Electric Asia",
    location: "Primeland, Muntinlupa",
    type: "Renovation",
    category: "commercial renovation",
    image: "images/wholesale-electric-asia.jpg",
  },
];

/* =========================================================
   CONTACT — where inquiries are sent
   ========================================================= */
const CONTACT_EMAIL = "ramcon.information@gmail.com";

/* Automatic sending (Formspree)
   1. Sign up free at https://formspree.io using your email
   2. Create a new form — you get a link like https://formspree.io/f/xyzabcd
   3. Paste only the last part (e.g. "xyzabcd") below
   Leave it empty ("") to use the visitor's email app instead. */
const FORMSPREE_ID = "xgaydnao";

/* =========================================================
   COST CALCULATOR — rates and options
   !! SAMPLE RATES ONLY — replace with your real prices !!
   All amounts are in Philippine Peso (PHP) per square meter.
   ========================================================= */
const CALCULATOR = {
  // construction cost per sqm, by finish level
  buildRate: { basic: 28000, standard: 38000, premium: 55000, elegant: 75000 },

  // design fee per sqm, by finish level
  designRate: { basic: 1200, standard: 1800, premium: 2500, elegant: 3200 },

  // commercial projects cost a bit more than residential
  typeFactor: { residential: 1, commercial: 1.15 },

  // renovation = this share of a new build cost
  renovationFactor: 0.55,

  // each extra floor adds this much to the cost (0.03 = +3%)
  extraFloorFactor: 0.03,

  // the estimate is shown as a range: total -10% to +10%
  rangeSpread: 0.1,

  area: { min: 20, max: 1000, step: 5, default: 120 },
};
