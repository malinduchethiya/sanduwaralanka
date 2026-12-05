/**
 * Business Configuration
 * All business-specific information should be configured here.
 * This makes it easy to update business details without touching component code.
 */

export interface BusinessConfig {
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  operatingHours: string;
  description: string;
  heroImage?: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface ProductConfig {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  specifications?: string[];
  applications?: string[];
  packaging?: string;
  minimumOrder?: string;
  supplyInfo?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export const businessConfig: BusinessConfig = {
  name: "Sanduwara Lanka",
  tagline: "Sri Lankan Coconut Coir Supplier",
  phone: "+94 77 123 4567",
  whatsapp: "+94771234567",
  email: "info@sanduwaralanka.com",
  address: "Coconut Estate, Kurunegala District, Sri Lanka",
  operatingHours: "Monday - Saturday: 8:00 AM - 5:00 PM",
  description: "Quality coconut husks and natural coconut coir, sourced in Sri Lanka and supplied to businesses looking for dependable agricultural materials.",
  heroImage: "/images/hero-coconut-husks.svg",
  socialLinks: {
    facebook: "https://facebook.com/sanduwaralanka",
    instagram: "https://instagram.com/sanduwaralanka",
    linkedin: "https://linkedin.com/company/sanduwaralanka",
  },
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const products: ProductConfig[] = [
  {
    id: "coconut-husks",
    name: "Coconut Husks",
    category: "Raw Material",
    shortDescription: "Natural coconut husks collected from Sri Lankan coconut plantations, ideal for various agricultural and industrial applications.",
    description: "Our coconut husks are carefully collected from mature coconuts in Sri Lanka's coconut-growing regions. These natural husks serve as excellent raw material for coir production, horticultural applications, and various industrial uses. Each batch is sorted to ensure quality and consistency.",
    image: "/images/coconut-husks.svg",
    specifications: [
      "Natural, unprocessed coconut husks",
      "Sourced from mature coconuts",
      "Free from chemical treatments",
      "Available in bulk quantities",
    ],
    applications: [
      "Coir fibre extraction",
      "Horticultural growing media",
      "Erosion control products",
      "Biodegradable packaging",
      "Animal bedding",
    ],
    packaging: "Loose bulk or as per customer requirements",
    minimumOrder: "Subject to availability - please inquire",
    supplyInfo: "Collected from local coconut estates in Kurunegala District. Supply quantities vary seasonally.",
  },
  {
    id: "coconut-coir-fibre",
    name: "Coconut Coir Fibre",
    category: "Processed Material",
    shortDescription: "Natural coir fibre extracted from coconut husks, suitable for brush making, rope production, and horticultural uses.",
    description: "Our coconut coir fibre is extracted through mechanical decortication of coconut husks. The fibre is cleaned and graded to meet various industrial requirements. Available in different grades suitable for different applications.",
    image: "/images/coconut-coir-fibre.svg",
    specifications: [
      "100% natural coconut fibre",
      "Mechanically extracted",
      "Available in multiple grades",
      "Low impurity content",
    ],
    applications: [
      "Brush and broom manufacturing",
      "Rope and twine production",
      "Mattress and upholstery filling",
      "Horticultural growing media",
      "Geotextiles and erosion control",
    ],
    packaging: "Compressed bales (approx. 100-120kg) or loose",
    minimumOrder: "Subject to availability - please inquire",
    supplyInfo: "Produced at our facility from locally sourced husks. Grade availability varies.",
  },
  {
    id: "coconut-husk-chips",
    name: "Coconut Husk Chips",
    category: "Processed Material",
    shortDescription: "Coconut husk chips (coco chips) - cubed husk pieces ideal for orchid growing, hydroponics, and potting mixes.",
    description: "Our coconut husk chips are produced by cutting coconut husks into uniform cubes. These chips provide excellent aeration and drainage for potting mixes, making them popular for orchid cultivation, hydroponics, and as a component in premium potting soils.",
    image: "/images/coconut-husk-chips.svg",
    specifications: [
      "Uniform cube sizing (approx. 10-20mm)",
      "Washed and cleaned",
      "Low salt content (EC < 0.5 mS/cm)",
      "pH neutral (5.5 - 6.5)",
      "High lignin content for durability",
    ],
    applications: [
      "Orchid and epiphyte cultivation",
      "Hydroponic growing media",
      "Potting mix component",
      "Soil amendment for drainage",
      "Mulching",
    ],
    packaging: "50L compressed blocks or loose bulk bags",
    minimumOrder: "Subject to availability - please inquire",
    supplyInfo: "Processed at our facility. Washed chips require additional processing time.",
  },
];

export const faqData = [
  {
    question: "What coconut-based products do you supply?",
    answer: "We supply coconut husks, coconut coir fibre, and coconut husk chips. Each product is available in different grades and specifications suitable for various applications.",
  },
  {
    question: "Do you accept bulk orders?",
    answer: "Yes, we primarily serve businesses with bulk requirements. Please contact us with your estimated quantities so we can discuss availability and supply arrangements.",
  },
  {
    question: "Can I request a quotation?",
    answer: "Absolutely. Please use our contact form or WhatsApp to share your requirements including product type, estimated quantity, and delivery location. We'll respond with availability and pricing.",
  },
  {
    question: "What information should I provide when contacting you?",
    answer: "To provide an accurate quotation, please include: the specific product you need, estimated quantity, preferred delivery location, any specific grade or specification requirements, and your timeline.",
  },
  {
    question: "Do you arrange delivery?",
    answer: "Delivery arrangements can be discussed as part of the quotation process. We can coordinate logistics based on your location and order requirements.",
  },
  {
    question: "Can I request specific product specifications?",
    answer: "Yes, we can provide detailed product specifications for each grade. Please let us know your specific requirements when you contact us.",
  },
  {
    question: "How can I contact the supplier directly?",
    answer: "You can reach us by phone at +94 77 123 4567, WhatsApp at +94 77 123 4567, or email at info@sanduwaralanka.com. Our operating hours are Monday to Saturday, 8:00 AM to 5:00 PM.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Collection",
    description: "Coconut husks are collected from relevant local sources in Sri Lanka's coconut-growing regions.",
  },
  {
    number: "02",
    title: "Preparation",
    description: "Materials are sorted, cleaned, and prepared according to the actual services offered and customer requirements.",
  },
  {
    number: "03",
    title: "Supply",
    description: "Customers contact the business to discuss quantities, pricing, and delivery arrangements for their orders.",
  },
];

export const whyChooseUs = [
  {
    title: "Direct Sourcing",
    description: "Direct sourcing from Sri Lankan coconut-growing regions ensures traceability and quality.",
  },
  {
    title: "Natural Materials",
    description: "Natural raw materials suitable for relevant agricultural and industrial applications.",
  },
  {
    title: "Flexible Supply",
    description: "Flexible supply quantities subject to seasonal availability and collection capacity.",
  },
  {
    title: "Direct Communication",
    description: "Direct communication for product inquiries, quotations, and supply arrangements.",
  },
];