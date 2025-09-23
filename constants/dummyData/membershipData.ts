// Dummy data structure for membership tiers - designed for backend integration
export interface MembershipTier {
  id: string;
  title: string;
  description: string;
  backgroundImage: string;
  price: number;
  order: number; // For sorting/display order
  features: string[];
  isPopular?: boolean;
  slug: string; // For URL routing
}

// Mock data that simulates what would come from a backend API
export const membershipTiers: MembershipTier[] = [
  {
    id: "black-tier",
    title: "BLACK",
    description:
      "Nothing Compares, Black delivers unmatched savings across luxury and lifestyle. Enjoy the greatest savings on luxury jewellery, watches, cars, and real estate — plus indulgent access to fine dining, fast food, and essential shops.",
    backgroundImage: "/assets/images/black.png",
    price: 10000,
    order: 1,
    slug: "black",
    features: [
      "Unmatched savings on luxury items",
      "Access to luxury jewellery and watches",
      "Premium car and real estate deals",
      "Fine dining and fast food access",
      "Essential shops coverage",
    ],
  },
  {
    id: "platinum-tier",
    title: "PLATINUM",
    description:
      "covers everything from hi-tech devices, home appliances, furniture, kitchen and bath, mobiles, TVs, and computers — plus fine dining to fast food, and Luxury to essential shops. It includes all the savings and access offered by Gold, Silver, and Blue, with a refined upgrade in reach and experience.",
    backgroundImage: "/assets/images/platinum.png",
    price: 5000,
    order: 2,
    slug: "platinum",
    features: [
      "Hi-tech devices and appliances",
      "Furniture, kitchen and bath",
      "Mobiles, TVs, and computers",
      "Fine dining to fast food",
      "All Gold, Silver, and Blue benefits",
    ],
  },
  {
    id: "gold-tier",
    title: "GOLD",
    description:
      "The Must-Have. Gold is the world's most popular membership, offering complete fashion coverage from head to toe — luxury labels to everyday essentials. Indulge in Michelin-starred dining, fast food favorites, and everything in between. It includes all the benefits of Silver and Blue, making it an essential tier for anyone seeking Luxury style, flavor, and value.",
    backgroundImage: "/assets/images/gold.png",
    price: 1500,
    order: 3,
    slug: "gold",
    isPopular: true,
    features: [
      "Complete fashion coverage",
      "Luxury labels to everyday essentials",
      "Michelin-starred dining access",
      "Fast food favorites",
      "All Silver and Blue benefits",
    ],
  },
  {
    id: "silver-tier",
    title: "SILVER",
    description:
      "is the choice for those who lean into luxury without overcommitting. It unlocks access to high-end shopping at Lacoste, Ralph Lauren, Boss, and similar brands that sit just beneath couture fashion. Members enjoy elevated dining experiences—from fine restaurants (excluding Michelin-starred venues) to everyday fast food—plus all the core lifestyle perks offered in the Blue tier.",
    backgroundImage: "/assets/images/silver.png",
    price: 500,
    order: 4,
    slug: "silver",
    features: [
      "High-end shopping brands",
      "Lacoste, Ralph Lauren, Boss access",
      "Fine restaurant dining",
      "Everyday fast food",
      "All Blue tier benefits",
    ],
  },
  {
    id: "blue-tier",
    title: "BLUE",
    description:
      "is designed for savvy individuals who understand the value of mindful spending. It includes essential high street brands like Zara and Mango, as well as affordable favorites such as Primark and Walmart. Dining benefits cover everything below fine dining. It also includes a wide range of everyday retailers across various categories.",
    backgroundImage: "/assets/images/blue.png",
    price: 150,
    order: 5,
    slug: "blue",
    features: [
      "High street brands",
      "Zara, Mango, Primark, Walmart",
      "Dining below fine dining",
      "Wide range of everyday retailers",
      "Essential category coverage",
    ],
  },
];
