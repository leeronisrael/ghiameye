export const PRACTICE = {
  name: "Hashemi Eye Care",
  doctor: "Benjamin Kambiz Ghiam, MD",
  doctorShort: "Dr. Ghiam",
  phone: "(818) 387-6565",
  phoneHref: "tel:+18183876565",
  email: "DrGhiam@HashemiEyeCare.com",
  fax: "(818) 387-6566",
  address: {
    street: "16542 Ventura Blvd, Suite #515",
    city: "Encino",
    state: "CA",
    zip: "91436",
    full: "16542 Ventura Blvd, Suite #515, Encino, CA 91436",
  },
  googleMapsUrl:
    "https://www.google.com/maps/place/16542+Ventura+Blvd+Suite+515+Encino+CA+91436",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.5!2d-118.501!3d34.158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s16542+Ventura+Blvd+%23515%2C+Encino%2C+CA+91436!5e0!3m2!1sen!2sus!4v1",
  hours: [
    { day: "Monday", hours: "8:00 AM – 5:00 PM" },
    { day: "Tuesday", hours: "8:00 AM – 5:00 PM" },
    { day: "Wednesday", hours: "8:00 AM – 5:00 PM" },
    { day: "Thursday", hours: "8:00 AM – 5:00 PM" },
    { day: "Friday", hours: "8:00 AM – 5:00 PM" },
    { day: "Saturday", hours: "Closed" },
    { day: "Sunday", hours: "Closed" },
  ],
  siteUrl: "https://www.ghiameye.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Conditions",
    href: "/conditions/optic-neuritis",
    children: [
      { label: "Optic Neuritis", href: "/conditions/optic-neuritis" },
      { label: "IIH / Pseudotumor Cerebri", href: "/conditions/iih" },
      { label: "Strabismus", href: "/conditions/strabismus" },
      { label: "Cranial Nerve Palsies", href: "/conditions/cranial-nerve-palsies" },
      { label: "Double Vision", href: "/conditions/double-vision" },
      { label: "Giant Cell Arteritis", href: "/conditions/giant-cell-arteritis" },
    ],
  },
  { label: "For Physicians", href: "/for-physicians" },
  { label: "New Patients", href: "/new-patients" },
  { label: "Contact", href: "/contact" },
] as const;
