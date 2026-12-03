export const WHATSAPP_NUMBER = "2347067478783";
export const PHONE_DISPLAY = "+234 706 747 8783";

export const wa = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Packages", href: "#packages" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#quote" },
];

export const brands = ["Deye", "Beve Power", "Nexus Power", "SMS", "itel"];

export const services = [
  {
    title: "Solar Panel Installation",
    text: "Complete solar systems for homes, offices and industrial facilities. Site assessment, design and full installation.",
  },
  {
    title: "Inverters & Lithium Batteries",
    text: "Supply and installation of quality hybrid inverters and lithium battery banks for uninterrupted power.",
  },
  {
    title: "Solar Street Lights",
    text: "Self-powered street lighting for estates, schools, roads and commercial premises.",
  },
  {
    title: "Home & Office Solar",
    text: "Tailored setups for residential and commercial properties, with upgrade and maintenance plans.",
  },
  {
    title: "Solar Pumping Machines",
    text: "Solar-powered water pumps for boreholes, farms and irrigation systems.",
  },
  {
    title: "Installation & Maintenance",
    text: "Professional installation and ongoing maintenance to keep your system running at its best.",
  },
];

const cdn = (id: string, w: number, q = 80) =>
  `https://hercules-cdn.com/cdn-cgi/image/w=${w},quality=${q},fit=scale-down,format=auto/${id}`;

export const heroImage = {
  src: cdn("file_HtupFgZH0UqDWhqAQjrsGyUV", 2048, 85),
  alt: "Solar panels on a rooftop at sunset",
};

export const recentInstall = {
  src: cdn("file_U3f7CFqu6OXa6XbhmHnPX7ww", 800, 85),
  alt: "Deye inverter with lithium battery rack installed by Keenlight",
};

export const projects = [
  {
    src: cdn("file_xw8eNxFLCqCSoksyp55sFmiP", 700),
    alt: "Industrial Deye inverter with rack battery bank and bypass panel",
  },
  {
    src: cdn("file_U3f7CFqu6OXa6XbhmHnPX7ww", 700),
    alt: "Deye hybrid inverter with 8-module lithium rack",
  },
  {
    src: cdn("file_D0d0pYXkwVVyUwg6SADBSCuX", 700),
    alt: "Hybrid inverter with Beve Power lithium battery",
    location: "Osogbo",
  },
  {
    src: cdn("file_Idgfftot3uVj3Yqdw0U4kRSS", 700),
    alt: "Wall-mounted inverter and Beve Power battery setup",
  },
  {
    src: cdn("file_reT6rUo1kdC2uAFCPLLxW2VN", 700),
    alt: "Hyper Power inverter with 25.6V 100Ah wall battery",
  },
  {
    src: cdn("file_LElQHF64J50NHLPFboTtL7J0", 700),
    alt: "Residential solar backup installation",
  },
];

export const packages = [
  {
    name: "Starter",
    price: "₦650K+",
    features: [
      "500W power station",
      "600W solar panel",
      "All accessories included",
      "Full wiring & installation",
      "1-month support",
    ],
  },
  {
    name: "Home Essential",
    price: "₦1.3M+",
    badge: "Best value",
    features: [
      "1.5KVA inverter system",
      "2–4 solar panels (200–450W)",
      "2.5KWh lithium battery",
      "Full wiring & installation",
      "2-month support",
    ],
  },
  {
    name: "Home Plus",
    price: "₦2.2M+",
    features: [
      "4.2KVA inverter system",
      "6pcs 450W mono panels",
      "2.5KWh lithium battery",
      "Full wiring & installation",
      "3-month support",
    ],
  },
  {
    name: "Premium",
    price: "₦5M+",
    features: [
      "11KVA inverter system",
      "16KWh lithium battery bank",
      "Full panel array included",
      "Full wiring & installation",
      "6-month support",
    ],
  },
];

export const customPackage = {
  name: "Need something bigger?",
  text: "We will build a package for you.",
  features: [
    "Industrial-scale solar systems",
    "Estate solar street lighting",
    "Full building electrical setup",
    "Solar upgrade & migration",
    "Multi-site projects",
  ],
};

export const packagesImage = {
  src: cdn("file_xw8eNxFLCqCSoksyp55sFmiP", 900),
  alt: "Industrial inverter and battery installation",
};

export const reasons = [
  {
    title: "Registered Company",
    text: "Keenlight Nigeria Limited is a fully registered, accountable Nigerian business.",
  },
  {
    title: "Trusted Brand Partners",
    text: "We supply genuine products from Deye, Beve Power, Nexus Power, SMS and itel.",
  },
  {
    title: "Quality & Safety First",
    text: "Every installation follows industry-standard wiring, protection and testing practices.",
  },
  {
    title: "Residential & Industrial",
    text: "From single-home setups to full industrial power systems, we handle every scale.",
  },
];